"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, ChevronUp, Trash2, Clock, Stethoscope, AlertTriangle } from "lucide-react"
import type { HistoryEntry } from "@/lib/types"

interface Props {
  entry: HistoryEntry
  onDelete: (id: string) => void
}

export default function HistoryCard({ entry, onDelete }: Props) {
  const [expanded, setExpanded] = useState(false)

  const date = new Date(entry.timestamp)
  const dateStr = date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
  const timeStr = date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  })

  const isEmergency = entry.result.type === "emergency"
  const conditionText = isEmergency
    ? "⚠️ Emergency!"
    : entry.result.condition?.split("\n")[0]?.slice(0, 60) ?? "Unknown"

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="rounded-2xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm overflow-hidden group"
    >
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left px-5 py-4 flex items-start gap-3 hover:bg-gray-50 dark:hover:bg-slate-750 transition-colors duration-150"
      >
        <div className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center ${isEmergency ? "bg-red-100 dark:bg-red-900/30" : "bg-emerald-100 dark:bg-emerald-900/30"}`}>
          {isEmergency
            ? <AlertTriangle size={16} className="text-red-500" />
            : <Stethoscope size={16} className="text-emerald-500" />
          }
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            {isEmergency ? (
              <span className="inline-block px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider">
                Emergency
              </span>
            ) : (
              <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-[10px] font-semibold">
                {conditionText}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 truncate mt-1">
            {entry.symptoms.length > 80 ? entry.symptoms.slice(0, 80) + "..." : entry.symptoms}
          </p>
        </div>

        <div className="flex-shrink-0 flex flex-col items-end gap-1.5">
          <div className="flex items-center gap-1 text-[10px] text-gray-400 dark:text-gray-500">
            <Clock size={10} />
            <span>{dateStr} {timeStr}</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(entry.id)
              }}
              className="p-1.5 rounded-lg text-gray-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
              aria-label="Delete entry"
            >
              <Trash2 size={14} />
            </button>
            {expanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
          </div>
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1 border-t border-gray-100 dark:border-slate-700">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                <span className="font-semibold">Symptoms:</span> {entry.symptoms}
              </div>

              {isEmergency ? (
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/30">
                  <p className="text-sm font-medium text-red-700 dark:text-red-300">
                    {entry.result.emergencyMessage}
                  </p>
                </div>
              ) : (
                <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  {entry.result.condition && (
                    <div>
                      <span className="font-semibold text-gray-800 dark:text-gray-200">Sambhavit Sthiti:</span>{" "}
                      {entry.result.condition.split("\n")[0]}
                    </div>
                  )}
                  {entry.result.medicines && (
                    <div>
                      <span className="font-semibold text-gray-800 dark:text-gray-200">Medicines:</span>{" "}
                      {entry.result.medicines.split("\n")[0]}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
