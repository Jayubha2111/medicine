"use client"

import { useState, useCallback, useEffect } from "react"
import { ThemeProvider } from "next-themes"
import { motion, AnimatePresence } from "framer-motion"
import { RefreshCw, HeartPulse, Sparkles } from "lucide-react"
import Header from "@/components/Header"
import SymptomInput from "@/components/SymptomInput"
import ResultCard from "@/components/ResultCard"
import EmergencyAlert from "@/components/EmergencyAlert"
import LandingPage from "@/components/LandingPage"
import LoginPage from "@/components/LoginPage"
import type { SymptomResult } from "@/lib/types"
import { saveEntry } from "@/lib/history"

type PageState = "landing" | "login" | "app"

export default function Home() {
  const [pageState, setPageState] = useState<PageState>("landing")
  const [userName, setUserName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<SymptomResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [checkedSymptoms, setCheckedSymptoms] = useState("")

  useEffect(() => {
    const saved = localStorage.getItem("mediguide_user")
    if (saved) {
      try {
        const { name, state } = JSON.parse(saved)
        if (name && state === "app") {
          setUserName(name)
          setPageState("app")
        }
      } catch {
        // ignore
      }
    }
  }, [])

  const handleLandingDone = () => {
    setPageState("login")
  }

  const handleLogin = (name: string) => {
    setUserName(name)
    setPageState("app")
    localStorage.setItem("mediguide_user", JSON.stringify({ name, state: "app" }))
  }

  const handleSubmit = useCallback(async (symptoms: string) => {
    setIsLoading(true)
    setResult(null)
    setError(null)
    setCheckedSymptoms(symptoms)

    try {
      const res = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms }),
      })

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.error || `Server error: ${res.status}`)
      }

      const data: SymptomResult = await res.json()
      setResult(data)
      saveEntry(symptoms, data)
    } catch (err) {
      if (err instanceof TypeError && err.message === "Failed to fetch") {
        setError("Internet connection check karein")
      } else {
        setError(err instanceof Error ? err.message : "Kuch error aa gaya, dobara try karein")
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleReset = () => {
    setResult(null)
    setError(null)
    setCheckedSymptoms("")
  }

  if (pageState === "landing") {
    return <LandingPage onStart={handleLandingDone} />
  }

  if (pageState === "login") {
    return <LoginPage onLogin={handleLogin} />
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <Header userName={userName} />
      <main className="flex-1 w-full mx-auto max-w-2xl px-4 py-6 sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-4">
            <Sparkles size={14} />
            AI-Powered Health Guidance
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Symptoms batao, <br />
            <span className="text-emerald-500">sahi guidance pao</span>
          </h1>
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
            Apne symptoms likhein ya chips se chunein. MediGuide aapko sambhavit bimari, OTC medicines, aur ghar ke nuskhe batayega
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
        >
          <div className="rounded-2xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800/50 shadow-sm p-5 sm:p-6 backdrop-blur-sm">
            <SymptomInput onSubmit={handleSubmit} isLoading={isLoading} />
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-6"
            >
              <div className="rounded-2xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800/50 shadow-sm p-8 text-center backdrop-blur-sm">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full border-[3px] border-emerald-500/30 border-t-emerald-500 animate-spin" />
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium animate-pulse">
                    <HeartPulse size={14} className="inline mr-1.5 text-emerald-400 animate-pulse" />
                    Checking symptoms...
                  </p>
                  <div className="flex gap-2 mt-1">
                    <div className="w-20 h-2.5 rounded-full bg-gray-200 dark:bg-slate-700 shimmer" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {error && !isLoading && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6"
            >
              <div className="rounded-2xl border border-red-200 dark:border-red-800/50 bg-red-50 dark:bg-red-900/20 p-5 text-center backdrop-blur-sm">
                <p className="text-sm font-medium text-red-700 dark:text-red-300 mb-3">{error}</p>
                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSubmit(checkedSymptoms)}
                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors shadow-md"
                  >
                    Retry
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {result && !isLoading && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 space-y-4"
            >
              {result.type === "emergency" ? (
                <EmergencyAlert message={result.emergencyMessage || ""} />
              ) : (
                <ResultCard
                  condition={result.condition || ""}
                  medicines={result.medicines || ""}
                  home={result.home || ""}
                  doctor={result.doctor || ""}
                  disclaimer={result.disclaimer || ""}
                />
              )}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex justify-center pt-2"
              >
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-800 dark:hover:text-gray-200 transition-all duration-200"
                >
                  <RefreshCw size={15} />
                  Dobara check karein
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-gray-200 dark:border-slate-700/50 py-6 mt-auto">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            MediGuide — AI-powered health guidance. Yeh sirf general information hai, medical advice nahi. 
            Kisi bhi health issue ke liye hamesha doctor se consult karein.
          </p>
        </div>
      </footer>
    </ThemeProvider>
  )
}
