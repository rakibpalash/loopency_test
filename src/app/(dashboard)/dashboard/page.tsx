import { KPICard } from "@/components/dashboard/kpi-card"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { DataTable } from "@/components/dashboard/data-table"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DollarSign,
  TrendingUp,
  Users,
  Wallet,
  Percent,
  Plus,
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

export default function DashboardPage() {
  return (
    <div className="space-y-6">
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
