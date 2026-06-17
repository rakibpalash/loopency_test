import { KPICard } from "@/components/dashboard/kpi-card"
import { DataTable } from "@/components/dashboard/data-table"
import { Button } from "@/components/ui/button"
import { Plus, TrendingUp, Users, DollarSign, Target } from "lucide-react"
import { mockKPICards, mockRecentDeals, mockActivities } from "@/lib/mock-data"
import { ActivityFeed } from "@/components/dashboard/activity-feed"

const dealColumns = [
  { key: "name", header: "Deal Name" },
  { key: "value", header: "Value", render: (value: unknown) => `$${Number(value).toLocaleString()}` },
  { key: "stage", header: "Stage" },
  { key: "closeDate", header: "Close Date" },
  { key: "owner", header: "Owner" },
]

export default function SalesDashboardPage() {
  const kpis = mockKPICards.sales

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Sales & CRM</h1>
          <p className="text-muted-foreground">Manage your leads, opportunities, and customer relationships.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Plus className="w-4 h-4 mr-2" />New Lead</Button>
          <Button><Plus className="w-4 h-4 mr-2" />New Deal</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <KPICard
            key={idx}
            title={kpi.title}
            value={kpi.value}
            change={kpi.change}
            changeType={kpi.changeType}
            icon={
              kpi.icon === "Target" ? <Target className="w-5 h-5 text-blue-600" /> :
              kpi.icon === "TrendingUp" ? <TrendingUp className="w-5 h-5 text-green-600" /> :
              kpi.icon === "Activity" ? <Users className="w-5 h-5 text-purple-600" /> :
              <DollarSign className="w-5 h-5 text-orange-600" />
            }
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DataTable title="Active Opportunities" columns={dealColumns} data={mockRecentDeals} statusColumn="stage" />
        </div>
        <ActivityFeed activities={mockActivities} />
      </div>
    </div>
  )
}
