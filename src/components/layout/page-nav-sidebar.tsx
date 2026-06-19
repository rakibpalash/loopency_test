"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { salesNavigation } from "@/lib/navigation"

export function PageNavSidebar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/sales") return pathname === "/sales"
    return pathname.startsWith(href)
  }

  return (
    <aside className="fixed inset-y-0 left-60 z-40 w-56 bg-white border-r border-slate-200 flex flex-col">
      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-3" aria-label="Sales navigation">
        {salesNavigation.map((group, groupIdx) => (
          <div key={groupIdx}>
            {group.section && (
              <div className="px-3 pt-4 pb-1.5">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  {group.section}
                </span>
              </div>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon
                const active = isActive(item.href)
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                        "active" in item && item.active
                          ? "bg-indigo-50 text-indigo-700 font-medium"
                          : active
                            ? "bg-slate-100 text-slate-900 font-medium"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.name}</span>
                    </Link>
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
