"use client"

import { useState } from "react"
import { ThemeProvider } from "@/context/theme-context"
import { MainSidebar } from "./main-sidebar"
import { PageNavSidebar } from "./page-nav-sidebar"
import { TopBar } from "./topbar"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
        {/* Main Sidebar (dark navy) */}
        <div className="hidden xl:block">
          <MainSidebar />
        </div>

        {/* Page Nav Sidebar (light) */}
        <div className="hidden xl:block">
          <PageNavSidebar />
        </div>

        {/* Right Sidebar - removed */}

        {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/50 xl:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          >
            <div className="w-60 h-full" onClick={(e) => e.stopPropagation()}>
              <MainSidebar />
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="xl:pl-[464px]">
          <TopBar />
          <main id="main-content" className="flex-1" tabIndex={-1}>
            {children}
          </main>
        </div>
      </div>
    </ThemeProvider>
  )
}
