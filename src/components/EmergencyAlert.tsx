"use client"

import { motion } from "framer-motion"
import { Ambulance, Phone, AlertTriangle } from "lucide-react"

interface Props {
  message: string
}

export default function EmergencyAlert({ message }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1, x: [0, -4, 4, -4, 4, 0] }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full rounded-2xl border-2 border-red-500 bg-red-50 dark:bg-red-950/30 shadow-lg overflow-hidden"
    >
      <div className="bg-gradient-to-r from-red-600 to-red-700 px-5 py-4 flex items-center gap-3">
        <div className="animate-pulse-emergency">
          <Ambulance size={28} className="text-white" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">TURANT DOCTOR KE PAAS JAAYEIN!</h2>
          <p className="text-sm text-red-200 font-medium">Emergency symptoms detected</p>
        </div>
      </div>

      <div className="px-5 py-5 text-sm text-red-800 dark:text-red-200 leading-relaxed font-medium">
        <p>{message}</p>
      </div>

      <div className="px-5 py-3 bg-red-100/50 dark:bg-red-950/40 border-t border-red-200 dark:border-red-800/30">
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Phone size={14} className="text-red-600 dark:text-red-400" />
            <span className="font-semibold text-red-800 dark:text-red-300">Emergency Numbers:</span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold shadow-md">
            <Ambulance size={12} />
            108 (Ambulance)
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-700 text-white text-xs font-bold shadow-md">
            <AlertTriangle size={12} />
            112 (Police)
          </span>
        </div>
      </div>
    </motion.div>
  )
}
