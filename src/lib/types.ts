export interface SymptomResult {
  type: "result" | "emergency"
  condition?: string
  medicines?: string
  home?: string
  doctor?: string
  disclaimer?: string
  emergencyMessage?: string
}

export interface HistoryEntry {
  id: string
  timestamp: number
  symptoms: string
  result: SymptomResult
}
