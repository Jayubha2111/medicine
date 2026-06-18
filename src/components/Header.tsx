"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Stethoscope, Clock, User } from "lucide-react"
import ThemeToggle from "./ThemeToggle"

interface Props {
  userName: string
}

export default function Header({ userName }: Props) {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-gray-200 dark:border-slate-700/50">
      <div className="mx-auto max-w-4xl px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white shadow-md group-hover:shadow-lg transition-shadow duration-200">
            <Stethoscope size={18} />
          </div>
          <div className="hidden sm:block">
            <span className="text-lg font-semibold text-gray-900 dark:text-white">MediGuide</span>
            <span className="ml-2 text-xs text-gray-500 dark:text-gray-400 font-medium">AI-powered health guidance</span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          {userName && (
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
              <User size={13} />
              {userName}
            </div>
          )}

          <Link
            href="/history"
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors duration-200"
          >
            <Clock size={15} />
            <span className="hidden sm:inline">History</span>
          </Link>

          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
