import { KPICard } from "@/components/dashboard/kpi-card"
import { BarChart3, TrendingUp, DollarSign, Users } from "lucide-react"

const analyticsKPIs = [
  { title: "Total Revenue", value: "$2.4M", change: "+12.5%", changeType: "increase" as const, icon: "DollarSign" },
  { title: "Growth Rate", value: "18.2%", change: "+3.1%", changeType: "increase" as const, icon: "TrendingUp" },
  { title: "Customer Count", value: "1,248", change: "+3.1%", changeType: "increase" as const, icon: "Users" },
  { title: "Reports Generated", value: "156", change: "+24", changeType: "increase" as const, icon: "BarChart3" },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">Business intelligence, custom reports, and data insights.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {analyticsKPIs.map((kpi, idx) => (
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
              <BarChart3 className="w-5 h-5 text-orange-600" />
            }
          />
        ))}
      </div>
    </div>
  )
}
