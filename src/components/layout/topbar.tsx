"use client"

import { Bell, Settings, Search, Plus, ChevronDown, Moon, Sun, Menu } from "lucide-react"
import { useTheme } from "@/context/theme-context"

export function TopBar() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark"

  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 transition-colors duration-200">
      <div className="flex items-center gap-3">
        <button
          className="p-2 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search anything... (Ctrl + K)"
            className="w-80 h-9 pl-9 pr-3 bg-slate-100 border-0 rounded-lg text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
            aria-label="Search"
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Create
          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <button
          className="relative p-2 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" aria-hidden="true" />
          <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            12
          </span>
        </button>
        <button
          className="p-2 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label="Settings"
        >
          <Settings className="w-5 h-5" aria-hidden="true" />
        </button>
        <button
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          role="switch"
          aria-checked={isDark}
        >
          {isDark ? (
            <Sun className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Moon className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
        <div className="flex items-center gap-2 ml-2 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
            <span className="text-indigo-700 text-xs font-semibold">SA</span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-slate-900">Shawon Ahmed</p>
            <p className="text-xs text-slate-500">ABC Electronics</p>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-400" aria-hidden="true" />
        </div>
      </div>
    </header>
  )
}
