import { KPICard } from "@/components/dashboard/kpi-card"
import { Button } from "@/components/ui/button"
import { Plus, Megaphone, Mail, TrendingUp, Users } from "lucide-react"

const marketingKPIs = [
  { title: "New Leads", value: "342", change: "+12%", changeType: "increase" as const, icon: "Users" },
  { title: "Active Campaigns", value: "8", change: "+2", changeType: "increase" as const, icon: "Megaphone" },
  { title: "Email Open Rate", value: "24.5%", change: "+1.8%", changeType: "increase" as const, icon: "Mail" },
  { title: "Marketing ROI", value: "3.2x", change: "+0.4x", changeType: "increase" as const, icon: "TrendingUp" },
]

export default function MarketingDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Marketing</h1>
          <p className="text-muted-foreground">Manage campaigns, email marketing, social media, and content.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Plus className="w-4 h-4 mr-2" />Create Email</Button>
          <Button><Plus className="w-4 h-4 mr-2" />New Campaign</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {marketingKPIs.map((kpi, idx) => (
          <KPICard
            key={idx}
            title={kpi.title}
            value={kpi.value}
            change={kpi.change}
            changeType={kpi.changeType}
            icon={
              kpi.icon === "Users" ? <Users className="w-5 h-5 text-blue-600" /> :
              kpi.icon === "Megaphone" ? <Megaphone className="w-5 h-5 text-purple-600" /> :
              kpi.icon === "Mail" ? <Mail className="w-5 h-5 text-orange-600" /> :
              <TrendingUp className="w-5 h-5 text-green-600" />
            }
          />
        ))}
      </div>
    </div>
  )
}
