"use client"

import { motion } from "framer-motion"
import { AlertTriangle, Shield, Stethoscope, Pill, Leaf } from "lucide-react"

interface Props {
  condition: string
  medicines: string
  home: string
  doctor: string
  disclaimer: string
}

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
}

function formatText(text: string) {
  return text.split("\n").map((line, i) => {
    const trimmed = line.trim()
    if (!trimmed) return null
    const isBullet = trimmed.startsWith("•")
    const content = isBullet ? trimmed.slice(1).trim() : trimmed
    return (
      <p key={i} className={`mb-2 last:mb-0 leading-relaxed ${isBullet ? "flex items-start gap-2" : ""}`}>
        {isBullet && <span className="text-emerald-400 mt-0.5 flex-shrink-0">▸</span>}
        <span>{content}</span>
      </p>
    )
  })
}

export default function ResultCard({ condition, medicines, home, doctor, disclaimer }: Props) {
  const sections = [
    {
      key: "condition",
      icon: Stethoscope,
      title: "Sambhavit Sthiti",
      content: condition,
      headerBg: "from-emerald-500/10 to-transparent",
      accentBorder: "border-l-emerald-500",
      iconColor: "text-emerald-400",
    },
    {
      key: "medicines",
      icon: Pill,
      title: "Suggested Medicines",
      content: medicines,
      headerBg: "from-blue-500/10 to-transparent",
      accentBorder: "border-l-blue-500",
      iconColor: "text-blue-400",
    },
    {
      key: "home",
      icon: Leaf,
      title: "Ghar ke Nuskhe",
      content: home,
      headerBg: "from-green-500/10 to-transparent",
      accentBorder: "border-l-green-500",
      iconColor: "text-green-400",
    },
  ]

  return (
    <div className="w-full space-y-4">
      {sections.map((section, i) => {
        const Icon = section.icon
        return (
          <motion.div
            key={section.key}
            custom={i}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            className={`rounded-2xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800/60 shadow-sm overflow-hidden border-l-4 ${section.accentBorder}`}
          >
            <div className={`flex items-center gap-2.5 px-5 py-3 border-b border-gray-100 dark:border-slate-700 bg-gradient-to-r ${section.headerBg}`}>
              <span className={section.iconColor}><Icon size={18} /></span>
              <h3 className="font-semibold text-sm text-gray-800 dark:text-gray-100">{section.title}</h3>
            </div>
            <div className="px-5 py-4 text-sm leading-relaxed text-gray-700 dark:text-gray-200">
              {formatText(section.content)}
            </div>
          </motion.div>
        )
      })}

      <motion.div
        custom={3}
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="rounded-2xl border border-amber-200 dark:border-amber-700/40 bg-amber-50 dark:bg-amber-900/15 shadow-sm overflow-hidden"
      >
        <div className="flex items-center gap-2.5 px-5 py-3 border-b border-amber-200 dark:border-amber-700/30 bg-gradient-to-r from-amber-500/10 to-transparent">
          <AlertTriangle size={18} className="text-amber-500" />
          <h3 className="font-semibold text-sm text-amber-800 dark:text-amber-300">
            Doctor ke paas kab jaayein
          </h3>
        </div>
        <div className="px-5 py-4 text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
          {formatText(doctor)}
        </div>
      </motion.div>

      <motion.div
        custom={4}
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="rounded-2xl border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-800/30 shadow-sm overflow-hidden"
      >
        <div className="flex items-center gap-2.5 px-5 py-3 border-b border-gray-100 dark:border-slate-700">
          <Shield size={14} className="text-gray-400 dark:text-gray-500" />
          <h3 className="font-semibold text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Disclaimer
          </h3>
        </div>
        <div className="px-5 py-4 text-xs text-gray-500 dark:text-gray-400 italic leading-relaxed">
          {disclaimer}
        </div>
      </motion.div>
    </div>
  )
}
