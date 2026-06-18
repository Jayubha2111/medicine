"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { User, ArrowRight, HeartPulse, Sparkles } from "lucide-react"

export default function LoginPage({ onLogin }: { onLogin: (name: string) => void }) {
  const [name, setName] = useState("")
  const [step, setStep] = useState(0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) {
      onLogin(name.trim())
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
      {/* Orbs */}
      <div className="fixed w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #667eea, transparent)",
          top: "-5%", right: "-5%",
          animation: "float 8s infinite ease-in-out",
          filter: "blur(80px)",
        }}
      />
      <div className="fixed w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #f093fb, transparent)",
          bottom: "-5%", left: "-5%",
          animation: "float 12s infinite ease-in-out reverse",
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10 w-full max-w-md mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, type: "spring" }}
            className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-500/20 mb-4"
          >
            <HeartPulse size={32} className="text-white" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white">Welcome to MediGuide</h1>
          <p className="text-sm text-gray-400 mt-1">Apna naam daalein aur shuru karein</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                <Sparkles size={12} className="inline mr-1 text-emerald-400" />
                Your Name
              </label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jaise: Rajesh, Priya..."
                  className="w-full h-12 pl-11 pr-4 rounded-xl bg-black/30 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200"
                  autoFocus
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!name.trim()}
              className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold text-sm shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30 hover:brightness-110 active:scale-[0.98] transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
            >
              {name.trim() ? (
                <>
                  Continue
                  <ArrowRight size={16} />
                </>
              ) : (
                "Enter your name to continue"
              )}
            </button>
          </form>

          <p className="mt-5 text-[10px] text-gray-600 text-center leading-relaxed">
            Yeh sirf general guidance hai. Medical advice ke liye hamesha doctor se milein.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
