"use client"

import { useState, useRef, useEffect } from "react"
import {
  Send, Loader2, Thermometer, Droplets, Brain, Activity,
  RotateCcw, Bone, Wind, Eye, Zap, AlertCircle
} from "lucide-react"

const SYMPTOM_CHIPS = [
  { label: "Bukhaar", icon: Thermometer, text: "bukhaar hai, temperature" },
  { label: "Sardi & Khansi", icon: Droplets, text: "sardi aur khansi hai" },
  { label: "Sar dard", icon: Brain, text: "sar dard hai" },
  { label: "Pet dard", icon: Activity, text: "pet dard hai" },
  { label: "Ulti/Nausea", icon: RotateCcw, text: "ulti ya jee matlana" },
  { label: "Kamar dard", icon: Bone, text: "kamar dard hai" },
  { label: "Khansee", icon: Wind, text: "khansee aa rahi hai" },
  { label: "Dant dard", icon: AlertCircle, text: "dant dard hai" },
  { label: "Aankh jalan", icon: Eye, text: "aankhon mein jalan hai" },
  { label: "Chakkar", icon: Zap, text: "chakkar aa rahe hain" },
]

interface Props {
  onSubmit: (symptoms: string) => void
  isLoading: boolean
}

export default function SymptomInput({ onSubmit, isLoading }: Props) {
  const [text, setText] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleChipClick = (chipText: string) => {
    setText((prev) => {
      const newVal = prev ? `${prev}, ${chipText}` : chipText
      return newVal
    })
    textareaRef.current?.focus()
  }

  const handleSubmit = () => {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return
    onSubmit(trimmed)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.ctrlKey && e.key === "Enter") {
      handleSubmit()
    }
  }

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [text])

  return (
    <div className="w-full space-y-4">
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => {
          if (e.target.value.length <= 500) setText(e.target.value)
        }}
        onKeyDown={handleKeyDown}
        placeholder="Apne symptoms yahan likhein... jaise: 2 din se sar dard hai, thoda bukhaar bhi hai"
        className="w-full min-h-[110px] p-4 rounded-2xl border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-800/60 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all duration-200 text-sm"
        disabled={isLoading}
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          {text.length}/500
        </span>
        <span className="text-xs text-gray-400 dark:text-gray-500 hidden sm:inline">
          Ctrl + Enter to submit
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {SYMPTOM_CHIPS.map((chip) => {
          const Icon = chip.icon
          return (
            <button
              key={chip.label}
              type="button"
              onClick={() => handleChipClick(chip.text)}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-full border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-800/40 text-gray-700 dark:text-gray-300 hover:border-emerald-400 dark:hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 hover:scale-105 active:scale-95 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon size={13} className="text-emerald-500 dark:text-emerald-400" />
              <span>{chip.label}</span>
            </button>
          )
        })}
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={!text.trim() || isLoading}
        className="w-full h-12 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/30 hover:brightness-110 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
      >
        {isLoading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Checking symptoms...
          </>
        ) : (
          <>
            <Send size={16} />
            Symptoms check karein
          </>
        )}
      </button>
    </div>
  )
}
