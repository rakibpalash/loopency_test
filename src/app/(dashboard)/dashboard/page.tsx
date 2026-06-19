"use client"

import { useState } from "react"
import Link from "next/link"
import { KPICard } from "@/components/dashboard/kpi-card"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { DataTable } from "@/components/dashboard/data-table"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  DollarSign,
  TrendingUp,
  Users,
  Wallet,
  Percent,
  Plus,
  Sparkles,
  X,
  ArrowRight,
} from "lucide-react"
import {
  mockKPICards,
  mockActivities,
  mockRecentDeals,
  mockLeaderboard,
} from "@/lib/mock-data"

const executiveKPIs = mockKPICards.executive
const salesKPIs = mockKPICards.sales

const dealColumns = [
  { key: "name", header: "Deal Name" },
  { key: "value", header: "Value", render: (value: unknown) => `$${Number(value).toLocaleString()}` },
  { key: "stage", header: "Stage" },
  { key: "closeDate", header: "Close Date" },
  { key: "owner", header: "Owner" },
]

const leaderboardColumns = [
  { key: "rank", header: "#", render: (value: unknown) => <span className="font-bold">{String(value)}</span> },
  { key: "name", header: "Rep" },
  { key: "revenue", header: "Revenue", render: (value: unknown) => `$${Number(value).toLocaleString()}` },
  { key: "quota", header: "Quota", render: (value: unknown) => `$${Number(value).toLocaleString()}` },
  { key: "deals", header: "Deals" },
  { key: "winRate", header: "Win Rate", render: (value: unknown) => `${value}%` },
]

const setupSteps = [
  { title: "Complete profile", done: true },
  { title: "Invite team", done: false },
  { title: "Create project", done: false },
  { title: "Configure billing", done: false },
  { title: "Explore integrations", done: false },
]

export default function DashboardPage() {
  const [showBanner, setShowBanner] = useState(true)
  const completedSteps = setupSteps.filter((s) => s.done).length

  return (
    <div className="space-y-6">
      {showBanner && (
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-4 text-white">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center shrink-0">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Get Started with Loopency</h3>
                <p className="text-sm text-blue-100 mb-3">
                  Complete {setupSteps.length - completedSteps} more step{setupSteps.length - completedSteps > 1 ? "s" : ""} to unlock the full experience
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  {setupSteps.map((step, i) => (
                    <div key={i} className="flex items-center gap-1 text-xs">
                      {step.done ? (
                        <span className="w-4 h-4 bg-green-400 rounded-full flex items-center justify-center">
                          <span className="text-white text-[10px]">✓</span>
                        </span>
                      ) : (
                        <span className="w-4 h-4 bg-white/20 rounded-full" />
                      )}
                      <span className={step.done ? "text-blue-100 line-through" : "text-white"}>{step.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link href="/get-started">
                <Button size="sm" className="bg-white text-blue-600 hover:bg-blue-50">
                  Continue Setup <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
              <button onClick={() => setShowBanner(false)} className="text-blue-200 hover:text-white p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, John! Here&apos;s your business overview.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            New Deal
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Lead
          </Button>
        </div>
      </div>

      {/* Tabs for different dashboard views */}
      <Tabs defaultValue="executive">
        <TabsList>
          <TabsTrigger value="executive">Executive</TabsTrigger>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="finance">Finance</TabsTrigger>
          <TabsTrigger value="hr">HR</TabsTrigger>
          <TabsTrigger value="operations">Operations</TabsTrigger>
        </TabsList>

        <TabsContent value="executive" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {executiveKPIs.map((kpi, idx) => (
              <KPICard
                key={idx}
                title={kpi.title}
                value={kpi.value}
                change={kpi.change}
                changeType={kpi.changeType}
                icon={
                  kpi.icon === "DollarSign" ? <DollarSign className="w-5 h-5 text-blue-600" /> :
                  kpi.icon === "TrendingUp" ? <TrendingUp className="w-5 h-5 text-green-600" /> :
                  kpi.icon === "Users" ? <Users className="w-5 h-5 text-purple-600" /> :
                  kpi.icon === "Wallet" ? <Wallet className="w-5 h-5 text-orange-600" /> :
                  <Percent className="w-5 h-5 text-teal-600" />
                }
              />
            ))}
          </div>

          {/* Charts and Activity Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <DataTable
                title="Recent Deals"
                columns={dealColumns}
                data={mockRecentDeals}
                statusColumn="stage"
              />
            </div>
            <div>
              <ActivityFeed activities={mockActivities} />
            </div>
          </div>

          {/* Leaderboard */}
          <DataTable
            title="Sales Leaderboard"
            columns={leaderboardColumns}
            data={mockLeaderboard}
          />
        </TabsContent>

        <TabsContent value="sales" className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {salesKPIs.map((kpi, idx) => (
              <KPICard
                key={idx}
                title={kpi.title}
                value={kpi.value}
                change={kpi.change}
                changeType={kpi.changeType}
                icon={
                  kpi.icon === "Target" ? <DollarSign className="w-5 h-5 text-blue-600" /> :
                  kpi.icon === "TrendingUp" ? <TrendingUp className="w-5 h-5 text-green-600" /> :
                  kpi.icon === "Activity" ? <Users className="w-5 h-5 text-purple-600" /> :
                  <Wallet className="w-5 h-5 text-orange-600" />
                }
              />
            ))}
          </div>
          <DataTable
            title="My Pipeline"
            columns={dealColumns}
            data={mockRecentDeals}
            statusColumn="stage"
          />
        </TabsContent>

        <TabsContent value="finance" className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockKPICards.finance.map((kpi, idx) => (
              <KPICard
                key={idx}
                title={kpi.title}
                value={kpi.value}
                change={kpi.change}
                changeType={kpi.changeType}
                icon={
                  kpi.icon === "Wallet" ? <Wallet className="w-5 h-5 text-blue-600" /> :
                  kpi.icon === "AlertTriangle" ? <TrendingUp className="w-5 h-5 text-red-600" /> :
                  kpi.icon === "Receipt" ? <Users className="w-5 h-5 text-orange-600" /> :
                  <Percent className="w-5 h-5 text-green-600" />
                }
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="hr" className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockKPICards.hr.map((kpi, idx) => (
              <KPICard
                key={idx}
                title={kpi.title}
                value={kpi.value}
                change={kpi.change}
                changeType={kpi.changeType}
                icon={
                  kpi.icon === "Users" ? <Users className="w-5 h-5 text-blue-600" /> :
                  kpi.icon === "UserPlus" ? <TrendingUp className="w-5 h-5 text-green-600" /> :
                  kpi.icon === "TrendingDown" ? <Users className="w-5 h-5 text-red-600" /> :
                  <Wallet className="w-5 h-5 text-purple-600" />
                }
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="operations" className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockKPICards.operations.map((kpi, idx) => (
              <KPICard
                key={idx}
                title={kpi.title}
                value={kpi.value}
                change={kpi.change}
                changeType={kpi.changeType}
                icon={
                  kpi.icon === "Package" ? <DollarSign className="w-5 h-5 text-blue-600" /> :
                  kpi.icon === "AlertTriangle" ? <TrendingUp className="w-5 h-5 text-red-600" /> :
                  kpi.icon === "FileText" ? <Users className="w-5 h-5 text-orange-600" /> :
                  <Wallet className="w-5 h-5 text-green-600" />
                }
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
