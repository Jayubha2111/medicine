import { NextRequest, NextResponse } from "next/server"
import Anthropic from "@anthropic-ai/sdk"
import { findBestMatch, formatIllnessResult } from "@/data/medicines"

const EMERGENCY_KEYWORDS = [
  "chest pain", "seena dard", "saans lene mein taklif", "sans lene mein taklif",
  "breathing", "unconscious", "behosh", "stroke", "severe bleeding", "khun",
  "very high fever", "tez bukhar", "105", "106", "heart attack",
  "chot lagi", "head injury", "sir mein chot", "baat nahi kar pa raha",
]

function detectEmergency(symptoms: string): boolean {
  const lower = symptoms.toLowerCase()
  return EMERGENCY_KEYWORDS.some((kw) => lower.includes(kw))
}

const SYSTEM_PROMPT = `You are MediGuide, an intelligent medical symptom checker for Indian users.

RESPONSE FORMAT — always respond using these exact XML tags:

For normal symptoms:
<CONDITION>Likely condition name and brief explanation in 2-3 lines</CONDITION>
<MEDICINES>List 2-3 OTC medicines available in India (brand names like Crocin, Dolo, Digene, Pudin Hara, etc.) with dosage and frequency. Format each as: Medicine Name — dose — frequency — note</MEDICINES>
<HOME>1-2 simple home remedies with instructions</HOME>
<DOCTOR>List 3-4 specific warning signs when the person must see a doctor immediately</DOCTOR>
<DISCLAIMER>⚠️ Yeh sirf general guidance hai. Koi bhi medicine lene se pehle doctor ya pharmacist se consult karein. Self-medication se bachein.</DISCLAIMER>

For SERIOUS/EMERGENCY symptoms (chest pain, difficulty breathing, unconsciousness, stroke signs, severe bleeding, very high fever):
<EMERGENCY>Emergency message in Hindi/Hinglish telling them to go to hospital immediately. Do not give any medicine suggestions.</EMERGENCY>

RULES:
1. Detect language (Hindi/English/Hinglish) and respond in SAME language
2. Only suggest OTC medicines, never prescription drugs
3. Be warm, clear, and easy to understand for common Indian users
4. Always include the disclaimer
5. Never definitively diagnose — always say "sambhavit" or "likely"`

function parseXmlResponse(text: string) {
  const extract = (tag: string) => {
    const regex = new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`)
    const match = text.match(regex)
    return match ? match[1].trim() : undefined
  }

  const emergency = extract("EMERGENCY")
  if (emergency) {
    return { type: "emergency" as const, emergencyMessage: emergency }
  }

  return {
    type: "result" as const,
    condition: extract("CONDITION"),
    medicines: extract("MEDICINES"),
    home: extract("HOME"),
    doctor: extract("DOCTOR"),
    disclaimer: extract("DISCLAIMER"),
  }
}

export async function POST(request: NextRequest) {
  try {
    const { symptoms } = await request.json()

    if (!symptoms || typeof symptoms !== "string" || !symptoms.trim()) {
      return NextResponse.json({ error: "Symptoms are required" }, { status: 400 })
    }

    // Check for emergency keywords first
    if (detectEmergency(symptoms)) {
      return NextResponse.json({
        type: "emergency",
        emergencyMessage: "🚨 Emergency symptoms detected! Turant 108 ambulance bulayein ya nearest hospital jaayein. Yeh koi ordinary bimari nahi hai, emergency medical help ki zaroorat hai.",
      })
    }

    const apiKey = process.env.ANTHROPIC_API_KEY
    const hasApiKey = apiKey && apiKey !== "your_anthropic_api_key_here"

    // Try Anthropic API if key is configured
    if (hasApiKey) {
      try {
        const anthropic = new Anthropic({ apiKey })

        const models = [
          "claude-sonnet-4-20250514",
          "claude-3-5-sonnet-20241022",
          "claude-3-5-haiku-20241022",
        ]

        let lastError: unknown
        let response = null

        for (const model of models) {
          try {
            response = await anthropic.messages.create({
              model,
              max_tokens: 1200,
              system: SYSTEM_PROMPT,
              messages: [{ role: "user", content: symptoms }],
            })
            break
          } catch (e) {
            lastError = e
            continue
          }
        }

        if (response) {
          const contentBlock = response.content[0]
          if (contentBlock.type === "text") {
            const parsed = parseXmlResponse(contentBlock.text)
            if (parsed) {
              return NextResponse.json(parsed)
            }
          }
        }

        // If all models failed due to credit balance, fall through to local DB
        if (lastError instanceof Error && (
          lastError.message.includes("credit balance") ||
          lastError.message.includes("billing")
        )) {
          // Fall through to local DB
        } else {
          throw lastError || new Error("All models failed")
        }
      } catch (apiError: unknown) {
        if (apiError instanceof Error && (
          apiError.message.includes("credit balance") ||
          apiError.message.includes("billing")
        )) {
          // Fall through to local DB
        } else {
          throw apiError
        }
      }
    }

    // Fallback to local medicine database
    const matched = findBestMatch(symptoms)
    if (!matched) {
      return NextResponse.json({
        type: "result",
        condition: "Koi specific bimari match nahi hui",
        medicines: "Is liye koi specific medicine suggest nahi kar sakte. Kripya doctor ya pharmacist se sampark karein.",
        home: "Aap general home remedies try kar sakte hain:\n• Gunguna paani peete rahein\n• Aaram karein\n• Halka khana khayein\n• Stress na lein",
        doctor: "Agar symptoms 2-3 din mein theek na ho, ya zyada serious ho jayein, to doctor se zaruur milein.\n\n• Agar bukhar 3 din se zyada rahe\n• Agar saans lene mein taklif ho\n• Agar dard se kaam na ho raha ho\n• Agar koi bhi serious lakshan ho",
        disclaimer: "⚠️ Yeh sirf general guidance hai. Koi bhi medicine lene se pehle doctor ya pharmacist se consult karein. Self-medication se bachein.",
      })
    }

    return NextResponse.json(formatIllnessResult(matched))
  } catch (error: unknown) {
    if (error instanceof Error) {
      if ("status" in error && (error as any).status === 429) {
        return NextResponse.json({ error: "Thodi der baad try karein" }, { status: 429 })
      }
      console.error("API Error:", error.message)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json({ error: "Kuch error aa gaya, dobara try karein" }, { status: 500 })
  }
}
