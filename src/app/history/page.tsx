"use client"

import { useState, useEffect, useCallback } from "react"
import { ThemeProvider } from "next-themes"
import { motion } from "framer-motion"
import { Clock, Trash2, Inbox } from "lucide-react"
import Header from "@/components/Header"
import HistoryCard from "@/components/HistoryCard"
import { getHistory, deleteEntry, clearHistory } from "@/lib/history"
import type { HistoryEntry } from "@/lib/types"

export default function HistoryPage() {
  const [entries, setEntries] = useState<HistoryEntry[]>([])
  const [userName, setUserName] = useState("")

  useEffect(() => {
    try {
      const saved = localStorage.getItem("mediguide_user")
      if (saved) {
        const { name } = JSON.parse(saved)
        if (name) setUserName(name)
      }
    } catch {}
  }, [])

  const loadHistory = useCallback(() => {
    setEntries(getHistory())
  }, [])

  useEffect(() => {
    loadHistory()
  }, [loadHistory])

  const handleDelete = (id: string) => {
    deleteEntry(id)
    loadHistory()
  }

  const handleClearAll = () => {
    if (entries.length === 0) return
    if (window.confirm("Saari history delete kar dein?")) {
      clearHistory()
      loadHistory()
    }
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <Header userName={userName} />
      <main className="flex-1 w-full mx-auto max-w-2xl px-4 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-light dark:bg-primary-dark/20 border border-primary/20 dark:border-primary/30 text-primary-dark dark:text-primary text-xs font-semibold mb-3">
                <Clock size={14} />
                History
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Past Symptom Checks
              </h1>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {entries.length === 0
                  ? "Abhi tak koi history nahi hai"
                  : `${entries.length} entry${entries.length !== 1 ? "ies" : "y"} saved`}
              </p>
            </div>

            {entries.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-red-200 dark:border-red-800/50 text-red-600 dark:text-red-400 text-xs font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <Trash2 size={14} />
                Clear all
              </button>
            )}
          </div>

          {entries.length === 0 ? (
            <div className="rounded-2xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800/50 shadow-sm p-12 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gray-100 dark:bg-slate-700 flex items-center justify-center mb-4">
                <Inbox size={24} className="text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-base font-semibold text-gray-700 dark:text-gray-300 mb-1">No history yet</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Jab aap symptoms check karenge, to history yahan dikhegi.
              </p>
            </div>
          ) : (
            <div className="grid gap-3">
              {entries.map((entry) => (
                <HistoryCard key={entry.id} entry={entry} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </motion.div>
      </main>

      <footer className="border-t border-gray-200 dark:border-slate-700/50 py-6 mt-auto">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            MediGuide — AI-powered health guidance. Sirf general information hai, medical advice nahi.
          </p>
        </div>
      </footer>
    </ThemeProvider>
  )
}
