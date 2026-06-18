"use client"

import { motion } from "framer-motion"
import { HeartPulse, ArrowRight, Sparkles, Shield } from "lucide-react"

export default function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
      {/* Animated orbs */}
      <div className="fixed w-[600px] h-[600px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #667eea, transparent)",
          top: "-10%", left: "-10%",
          animation: "float 8s infinite ease-in-out",
          filter: "blur(80px)",
        }}
      />
      <div className="fixed w-[400px] h-[400px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #f093fb, transparent)",
          bottom: "-5%", right: "-5%",
          animation: "float 12s infinite ease-in-out reverse",
          filter: "blur(80px)",
        }}
      />
      <div className="fixed w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #4facfe, transparent)",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          animation: "float 10s infinite ease-in-out",
          filter: "blur(80px)",
        }}
      />

      {/* Grid overlay */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-6 text-center max-w-2xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 backdrop-blur-sm text-emerald-300 text-xs font-semibold mb-8"
        >
          <Sparkles size={14} />
          AI-Powered Health Guidance
        </motion.div>

        {/* Logo icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-2xl shadow-emerald-500/25 mb-8"
        >
          <HeartPulse size={40} className="text-white" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight"
        >
          MediGuide
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-4 text-lg sm:text-xl text-gray-300 font-light"
        >
          Symptoms batao, <span className="text-emerald-400 font-semibold">sahi guidance pao</span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-3 text-sm text-gray-500 max-w-md"
        >
          AI-powered medicine advisor jo aapko OTC medicines, home remedies, aur doctor guidance deta hai
        </motion.p>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mt-8"
        >
          {["OTC Medicine Suggestions", "Home Remedies", "Emergency Detection", "100% Free"].map((feat, i) => (
            <span key={i} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-gray-300 backdrop-blur-sm">
              <Shield size={12} className="text-emerald-400" />
              {feat}
            </span>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          onClick={onStart}
          className="mt-10 group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold text-base shadow-xl shadow-emerald-500/25 hover:shadow-2xl hover:shadow-emerald-500/30 hover:brightness-110 active:scale-[0.98] transition-all duration-300"
        >
          Get Started
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
        </motion.button>

        {/* Bottom text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-xs text-gray-600"
        >
          Yeh sirf general guidance hai, medical advice nahi
        </motion.p>
      </div>
    </div>
  )
}
