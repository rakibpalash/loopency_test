import { KPICard } from "@/components/dashboard/kpi-card"
import { Button } from "@/components/ui/button"
import { Plus, Target, Clock, AlertTriangle, TrendingUp } from "lucide-react"

const projectKPIs = [
  { title: "Active Projects", value: "24", change: "+3", changeType: "increase" as const, icon: "Target" },
  { title: "On-Time Delivery", value: "92%", change: "+2.1%", changeType: "increase" as const, icon: "TrendingUp" },
  { title: "Budget Variance", value: "-3.2%", change: "+1.1%", changeType: "increase" as const, icon: "DollarSign" },
  { title: "At Risk", value: "3", change: "-1", changeType: "increase" as const, icon: "AlertTriangle" },
]

export default function ProjectsDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-muted-foreground">Manage projects, tasks, milestones, and team resources.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Plus className="w-4 h-4 mr-2" />New Task</Button>
          <Button><Plus className="w-4 h-4 mr-2" />New Project</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {projectKPIs.map((kpi, idx) => (
          <KPICard
            key={idx}
            title={kpi.title}
            value={kpi.value}
            change={kpi.change}
            changeType={kpi.changeType}
            icon={
              kpi.icon === "Target" ? <Target className="w-5 h-5 text-blue-600" /> :
              kpi.icon === "TrendingUp" ? <TrendingUp className="w-5 h-5 text-green-600" /> :
              kpi.icon === "DollarSign" ? <Clock className="w-5 h-5 text-orange-600" /> :
              <AlertTriangle className="w-5 h-5 text-red-600" />
            }
          />
        ))}
      </div>
    </div>
  )
}
