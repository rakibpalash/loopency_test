"use client"

import { useState } from "react"
import {
  TrendingUp,
  TrendingDown,
  Users,
  Target,
  Percent,
  DollarSign,
  Calendar,
  Filter,
  MoreHorizontal,
  ChevronDown,
  Phone,
  Mail,
  FileText,
  CheckSquare,
  Eye,
} from "lucide-react"

const kpiCards = [
  {
    title: "Total Revenue",
    value: "৳ 12,45,000",
    change: "+18.6%",
    changeType: "increase" as const,
    vs: "vs Apr 2026",
    icon: DollarSign,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    sparkData: [40, 35, 50, 45, 55, 48, 60, 55, 65, 70, 68, 75],
  },
  {
    title: "New Leads",
    value: "128",
    change: "+24.5%",
    changeType: "increase" as const,
    vs: "vs Apr 2026",
    icon: Users,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    sparkData: [30, 35, 32, 40, 38, 45, 42, 50, 48, 55, 52, 60],
  },
  {
    title: "Open Opportunities",
    value: "56",
    change: "-8.2%",
    changeType: "decrease" as const,
    vs: "vs Apr 2026",
    icon: Target,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
    sparkData: [50, 48, 52, 45, 48, 42, 45, 40, 42, 38, 40, 35],
  },
  {
    title: "Win Rate",
    value: "32.6%",
    change: "+5.1%",
    changeType: "increase" as const,
    vs: "vs Apr 2026",
    icon: Percent,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    sparkData: [25, 28, 26, 30, 28, 32, 30, 33, 31, 34, 32, 35],
  },
  {
    title: "Avg. Deal Value",
    value: "৳ 22,230",
    change: "+10.3%",
    changeType: "increase" as const,
    vs: "vs Apr 2026",
    icon: DollarSign,
    iconBg: "bg-pink-50",
    iconColor: "text-pink-600",
    sparkData: [18, 20, 19, 22, 21, 24, 23, 25, 24, 26, 25, 28],
  },
]

const pipelineColumns = [
  {
    title: "New Lead",
    count: 32,
    value: "৳ 4,50,000",
    color: "blue",
    deals: [
      { name: "Rahim Enterprise", value: "৳ 80,000" },
      { name: "Tech World BD", value: "৳ 1,20,000" },
      { name: "Green Mart Ltd.", value: "৳ 60,000" },
    ],
    more: 29,
  },
  {
    title: "Qualified",
    count: 18,
    value: "৳ 8,75,000",
    color: "amber",
    deals: [
      { name: "Smart Solutions", value: "৳ 2,50,000" },
      { name: "ABC Traders", value: "৳ 1,80,000" },
      { name: "Digital Hub", value: "৳ 1,45,000" },
    ],
    more: 15,
  },
  {
    title: "Proposal",
    count: 12,
    value: "৳ 6,20,000",
    color: "purple",
    deals: [
      { name: "NextGen Ltd.", value: "৳ 2,20,000" },
      { name: "Fashion Hub", value: "৳ 1,25,000" },
      { name: "Electro Mart", value: "৳ 2,40,000" },
    ],
    more: 9,
  },
  {
    title: "Negotiation",
    count: 7,
    value: "৳ 4,15,000",
    color: "orange",
    deals: [
      { name: "Global Tech", value: "৳ 2,10,000" },
      { name: "Power Plus", value: "৳ 1,25,000" },
      { name: "Brand Factory", value: " 80,000" },
    ],
    more: 4,
  },
  {
    title: "Won",
    count: 5,
    value: "৳ 3,80,000",
    color: "emerald",
    deals: [
      { name: "Metro BD", value: " 1,80,000" },
      { name: "Super Store", value: "৳ 1,20,000" },
      { name: "Online Bazar", value: "৳ 80,000" },
    ],
    more: 2,
  },
]

const colorMap: Record<string, { bg: string; text: string; border: string; lightBg: string }> = {
  blue: { bg: "bg-blue-500", text: "text-blue-600", border: "border-blue-200", lightBg: "bg-blue-50" },
  amber: { bg: "bg-amber-500", text: "text-amber-600", border: "border-amber-200", lightBg: "bg-amber-50" },
  purple: { bg: "bg-purple-500", text: "text-purple-600", border: "border-purple-200", lightBg: "bg-purple-50" },
  orange: { bg: "bg-orange-500", text: "text-orange-600", border: "border-orange-200", lightBg: "bg-orange-50" },
  emerald: { bg: "bg-emerald-500", text: "text-emerald-600", border: "border-emerald-200", lightBg: "bg-emerald-50" },
}

const activities = [
  { type: "meeting", label: "Client Meeting with Rahim Enterprise", time: "10:00 AM - 11:00 AM", tag: "Meeting", tagColor: "bg-blue-100 text-blue-700" },
  { type: "call", label: "Follow up call with NextGen Ltd.", time: "01:00 PM - 01:30 PM", tag: "Call", tagColor: "bg-emerald-100 text-emerald-700" },
  { type: "email", label: "Send proposal to ABC Traders", time: "03:00 PM - 03:30 PM", tag: "Email", tagColor: "bg-amber-100 text-amber-700" },
  { type: "task", label: "Prepare quotation for Global Tech", time: "05:00 PM - 05:30 PM", tag: "Task", tagColor: "bg-purple-100 text-purple-700" },
]

const tasks = [
  { label: "Follow up with Smart Solutions", sub: "Call", priority: "High", priorityColor: "bg-red-100 text-red-700", due: "Today" },
  { label: "Prepare proposal for Fashion Hub", sub: "Proposal", priority: "Medium", priorityColor: "bg-amber-100 text-amber-700", due: "Today" },
  { label: "Send quotation to Tech World BD", sub: "Email", priority: "Medium", priorityColor: "bg-amber-100 text-amber-700", due: "Tomorrow" },
  { label: "Client meeting with Metro BD", sub: "Meeting", priority: "Low", priorityColor: "bg-blue-100 text-blue-700", due: "22 May" },
  { label: "Verify documents of New Leads", sub: "Task", priority: "Low", priorityColor: "bg-blue-100 text-blue-700", due: "23 May" },
]

const invoices = [
  { id: "INV-2026-00124", client: "Metro BD", amount: "৳ 48,500", status: "Paid", statusColor: "bg-emerald-100 text-emerald-700" },
  { id: "INV-2026-00123", client: "Super Store", amount: "৳ 65,000", status: "Unpaid", statusColor: "bg-red-100 text-red-700" },
  { id: "INV-2026-00122", client: "Online Bazar", amount: "৳ 32,000", status: "Partial", statusColor: "bg-amber-100 text-amber-700" },
  { id: "INV-2026-00121", client: "Power Plus", amount: "৳ 28,500", status: "Unpaid", statusColor: "bg-red-100 text-red-700" },
  { id: "INV-2026-00120", client: "Global Tech", amount: "৳ 54,000", status: "Paid", statusColor: "bg-emerald-100 text-emerald-700" },
]

const sparklinePoints = (data: number[], width: number, height: number) => {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  return data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * width
      const y = height - ((d - min) / range) * height
      return `${x},${y}`
    })
    .join(" ")
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const points = sparklinePoints(data, 120, 32)
  const colorMap2: Record<string, string> = {
    blue: "#3b82f6",
    emerald: "#10b981",
    orange: "#f59e0b",
    purple: "#8b5cf6",
    pink: "#ec4899",
  }
  return (
    <svg viewBox="0 0 120 32" className="w-full h-8" aria-hidden="true">
      <polyline
        fill="none"
        stroke={colorMap2[color] || "#3b82f6"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  )
}

const salesTrendData = [50, 65, 70, 72, 75, 78, 95, 98, 100, 92, 88, 95, 110, 125, 135, 140, 148, 145, 138, 142, 150, 148, 145, 150, 155, 152, 148, 155, 160, 158, 165]

const trendPoints = sparklinePoints(salesTrendData, 400, 160)

export default function SalesOverviewPage() {
  const [activeTab, setActiveTab] = useState("Overview")

  const tabs = ["Overview", "Dashboard", "Pipeline", "Activities", "Targets", "Performance"]

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-200">
      {/* Page Header */}
      <div className="px-6 pt-5 pb-4">
        <h1 className="text-lg font-semibold text-slate-900 dark:text-white">Sales & CRM Overview</h1>
      </div>

      {/* Tabs */}
      <div className="px-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1 overflow-x-auto" role="tablist" aria-label="Sales views">
          {tabs.map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                activeTab === tab
                  ? "border-indigo-600 text-indigo-600 dark:text-indigo-400"
                  : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Toolbar */}
      <div className="px-6 py-3 flex items-center gap-2">
        <button className="inline-flex items-center gap-2 px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors bg-white dark:bg-slate-900">
          <Calendar className="w-4 h-4" aria-hidden="true" />
          01 May - 31 May 2026
          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <button className="inline-flex items-center gap-2 px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors bg-white dark:bg-slate-900">
          <Filter className="w-4 h-4" aria-hidden="true" />
          Filter
        </button>
        <button className="p-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors bg-white dark:bg-slate-900" aria-label="More options">
          <MoreHorizontal className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* KPI Cards */}
      <div className="px-6 pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {kpiCards.map((kpi, idx) => {
            const Icon = kpi.icon
            const isIncrease = kpi.changeType === "increase"
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-8 h-8 rounded-lg ${kpi.iconBg} dark:bg-slate-800 flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${kpi.iconColor}`} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{kpi.title}</span>
                </div>
                <p className="text-xl font-bold text-slate-900 dark:text-white mb-1">{kpi.value}</p>
                <div className="flex items-center gap-1.5 mb-3">
                  {isIncrease ? (
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                  )}
                  <span className={`text-xs font-medium ${isIncrease ? "text-emerald-600" : "text-red-600"}`}>
                    {kpi.change}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500">{kpi.vs}</span>
                </div>
                <Sparkline data={kpi.sparkData} color={kpi.iconBg.replace("bg-", "").replace("-50", "")} />
              </div>
            )
          })}
        </div>
      </div>

      {/* Pipeline + Trend */}
      <div className="px-6 pb-4">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          {/* Sales Pipeline */}
          <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Sales Pipeline</h2>
              <select className="text-xs border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" aria-label="Pipeline view">
                <option>Pipeline View</option>
              </select>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {pipelineColumns.map((col) => {
                const colors = colorMap[col.color]
                return (
                  <div key={col.title} className="min-w-[180px] flex-1">
                    <div className={`${colors.lightBg} dark:bg-slate-800 rounded-lg p-3 mb-2`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-xs font-semibold ${colors.text}`}>{col.title}</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{col.count} Leads</span>
                      </div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{col.value}</p>
                    </div>
                    <div className="space-y-2">
                      {col.deals.map((deal, i) => (
                        <div key={i} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 hover:shadow-sm transition-shadow cursor-pointer">
                          <p className="text-xs font-medium text-slate-900 dark:text-white">{deal.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{deal.value}</p>
                        </div>
                      ))}
                      {col.more > 0 && (
                        <button className="text-xs text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                          + {col.more} more
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Sales Trend */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Sales Trend</h2>
              <select className="text-xs border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" aria-label="Time period">
                <option>This Month</option>
              </select>
            </div>
            <div className="h-40">
              <svg viewBox="0 0 400 160" className="w-full h-full" aria-hidden="true">
                <line x1="0" y1="40" x2="400" y2="40" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" />
                <line x1="0" y1="80" x2="400" y2="80" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" />
                <line x1="0" y1="120" x2="400" y2="120" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,4" />
                <text x="0" y="38" className="text-[8px] fill-slate-400">200K</text>
                <text x="0" y="78" className="text-[8px] fill-slate-400">150K</text>
                <text x="0" y="118" className="text-[8px] fill-slate-400">100K</text>
                <text x="0" y="158" className="text-[8px] fill-slate-400">0</text>
                <polyline
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={trendPoints}
                />
                {salesTrendData.map((d, i) => {
                  const x = (i / (salesTrendData.length - 1)) * 400
                  const max = Math.max(...salesTrendData)
                  const min = Math.min(...salesTrendData)
                  const y = 160 - ((d - min) / (max - min)) * 160
                  return <circle key={i} cx={x} cy={y} r="3" fill="#6366f1" />
                })}
              </svg>
            </div>
            <div className="flex justify-between mt-2 px-1">
              {["1 May", "8 May", "15 May", "22 May", "31 May"].map((d) => (
                <span key={d} className="text-[10px] text-slate-400">{d}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Activities + Tasks + Invoices */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* My Activities */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">My Activities</h2>
              <button className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">
                View Calendar
              </button>
            </div>
            <div className="space-y-3">
              {activities.map((activity, i) => {
                const iconMap = {
                  meeting: <Calendar className="w-4 h-4 text-blue-600" aria-hidden="true" />,
                  call: <Phone className="w-4 h-4 text-emerald-600" aria-hidden="true" />,
                  email: <Mail className="w-4 h-4 text-amber-600" aria-hidden="true" />,
                  task: <FileText className="w-4 h-4 text-purple-600" aria-hidden="true" />,
                }
                return (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0">
                      {iconMap[activity.type as keyof typeof iconMap]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-900 dark:text-white">{activity.label}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{activity.time}</p>
                    </div>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${activity.tagColor}`}>
                      {activity.tag}
                    </span>
                  </div>
                )
              })}
            </div>
            <button className="mt-4 text-xs text-indigo-600 dark:text-indigo-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">
              View all activities
            </button>
          </div>

          {/* Upcoming Tasks */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Upcoming Tasks</h2>
              <button className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">
                View All
              </button>
            </div>
            <div className="space-y-3">
              {tasks.map((task, i) => (
                <div key={i} className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-0"
                    aria-label={`Mark "${task.label}" as complete`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-900 dark:text-white">{task.label}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{task.sub}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${task.priorityColor}`}>
                      {task.priority}
                    </span>
                    <span className="text-[10px] text-slate-400">{task.due}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Invoices */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Invoices</h2>
              <button className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">
                View All
              </button>
            </div>
            <div className="space-y-3">
              {invoices.map((inv, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-900 dark:text-white">{inv.id}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{inv.client}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{inv.amount}</span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${inv.statusColor}`}>
                      {inv.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
