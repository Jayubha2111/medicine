"use client"

import { HistoryEntry } from "./types"

const STORAGE_KEY = "mediguide_history"
const MAX_ENTRIES = 50

export function getHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as HistoryEntry[]
  } catch {
    return []
  }
}

export function saveEntry(symptoms: string, result: HistoryEntry["result"]): void {
  if (typeof window === "undefined") return
  try {
    const history = getHistory()
    const entry: HistoryEntry = {
      id: crypto.randomUUID?.() ?? `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      timestamp: Date.now(),
      symptoms,
      result,
    }
    history.unshift(entry)
    if (history.length > MAX_ENTRIES) history.length = MAX_ENTRIES
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  } catch {
    // localStorage may be full or unavailable, silently fail
  }
}

export function deleteEntry(id: string): void {
  if (typeof window === "undefined") return
  try {
    const history = getHistory().filter((e) => e.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  } catch {
    // silently fail
  }
}

export function clearHistory(): void {
  if (typeof window === "undefined") return
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // silently fail
  }
}
