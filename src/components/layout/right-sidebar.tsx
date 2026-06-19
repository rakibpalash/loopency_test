"use client"

import { Sparkles, MessageSquare, Calendar, FileText, ClipboardCheck, ChevronLeft } from "lucide-react"

export function RightSidebar() {
  const rightNavItems = [
    { icon: Sparkles, label: "AI Assistant", color: "text-indigo-500", bg: "bg-indigo-50" },
    { icon: MessageSquare, label: "Messages", color: "text-blue-500", bg: "bg-blue-50", badge: 5 },
    { icon: Calendar, label: "Calendar", color: "text-purple-500", bg: "bg-purple-50" },
    { icon: FileText, label: "Documents", color: "text-orange-500", bg: "bg-orange-50" },
    { icon: ClipboardCheck, label: "Tasks", color: "text-green-500", bg: "bg-green-50" },
  ]

  return (
    <aside className="fixed inset-y-0 right-0 z-40 w-16 bg-white border-l border-slate-200 flex flex-col items-center py-4 gap-1">
      {rightNavItems.map((item) => {
        const Icon = item.icon
        return (
          <button
            key={item.label}
            className="relative flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 group"
            aria-label={item.label}
          >
            <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center`}>
              <Icon className={`w-4 h-4 ${item.color}`} aria-hidden="true" />
            </div>
            <span className="text-[10px] text-slate-500 group-hover:text-slate-700">{item.label}</span>
            {item.badge && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </button>
        )
      })}
      <div className="flex-1" />
      <button
        className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        aria-label="Collapse sidebar"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
      </button>
    </aside>
  )
}
