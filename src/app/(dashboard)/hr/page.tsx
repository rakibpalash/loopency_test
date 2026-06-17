import { KPICard } from "@/components/dashboard/kpi-card"
import { Button } from "@/components/ui/button"
import { Plus, Users, UserPlus, Calendar, Award } from "lucide-react"
import { mockKPICards } from "@/lib/mock-data"

export default function HRDashboardPage() {
  const kpis = mockKPICards.hr

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">HR & Payroll</h1>
          <p className="text-muted-foreground">Manage employees, recruitment, payroll, and performance.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Plus className="w-4 h-4 mr-2" />Create Job Post</Button>
          <Button><Plus className="w-4 h-4 mr-2" />Run Payroll</Button>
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
              kpi.icon === "Users" ? <Users className="w-5 h-5 text-blue-600" /> :
              kpi.icon === "UserPlus" ? <UserPlus className="w-5 h-5 text-green-600" /> :
              kpi.icon === "TrendingDown" ? <Calendar className="w-5 h-5 text-red-600" /> :
              <Award className="w-5 h-5 text-purple-600" />
            }
          />
        ))}
      </div>
    </div>
  )
}
