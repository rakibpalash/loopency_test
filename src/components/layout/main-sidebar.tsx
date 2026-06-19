"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { mainNavigation } from "@/lib/navigation"
import { ChevronRight, ChevronDown, ChevronUp } from "lucide-react"

export function MainSidebar() {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState<string[]>(["/sales"])

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard"
    return pathname.startsWith(href)
  }

  const toggleExpand = (href: string) => {
    setExpandedItems((prev) =>
      prev.includes(href) ? prev.filter((item) => item !== href) : [...prev, href]
    )
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-60 bg-slate-900 flex flex-col">
      {/* Logo */}
      <div className="h-14 flex items-center px-4 border-b border-slate-800">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-indigo-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xs">L</span>
          </div>
          <span className="text-base font-semibold text-white">Loopency</span>
          <span className="text-xs text-indigo-400 font-medium">ERP</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-3" aria-label="Main navigation">
        {mainNavigation.map((group, groupIdx) => (
          <div key={groupIdx}>
            {group.divider && <div className="mx-0 my-3 border-t border-slate-800" />}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon
                const active = isActive(item.href)
                const isExpanded = expandedItems.includes(item.href)

                return (
                  <li key={item.name}>
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 rounded-lg text-sm flex-1 transition-colors",
                          active
                            ? "bg-indigo-600 text-white font-medium"
                            : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                        )}
                        aria-current={active ? "page" : undefined}
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.name}</span>
                      </Link>
                      {"expanded" in item && item.expanded && (
                        <button
                          onClick={() => toggleExpand(item.href)}
                          className="p-1 text-slate-500 hover:text-slate-300 transition-colors"
                          aria-label={isExpanded ? "Collapse" : "Expand"}
                          aria-expanded={isExpanded}
                        >
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}
