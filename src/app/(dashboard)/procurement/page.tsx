import { KPICard } from "@/components/dashboard/kpi-card"
import { Button } from "@/components/ui/button"
import { Plus, ShoppingCart, Truck, FileText, Users } from "lucide-react"

const procurementKPIs = [
  { title: "Pending POs", value: "18", change: "+4", changeType: "decrease" as const, icon: "FileText" },
  { title: "To Receive", value: "12", change: "-2", changeType: "increase" as const, icon: "Truck" },
  { title: "Active Vendors", value: "45", change: "+3", changeType: "increase" as const, icon: "Users" },
  { title: "Savings YTD", value: "$124K", change: "+8.5%", changeType: "increase" as const, icon: "ShoppingCart" },
]

export default function ProcurementDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Procurement</h1>
          <p className="text-muted-foreground">Manage purchase orders, vendors, and goods receipt.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Plus className="w-4 h-4 mr-2" />New RFQ</Button>
          <Button><Plus className="w-4 h-4 mr-2" />New PO</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {procurementKPIs.map((kpi, idx) => (
          <KPICard
            key={idx}
            title={kpi.title}
            value={kpi.value}
            change={kpi.change}
            changeType={kpi.changeType}
            icon={
              kpi.icon === "FileText" ? <FileText className="w-5 h-5 text-blue-600" /> :
              kpi.icon === "Truck" ? <Truck className="w-5 h-5 text-orange-600" /> :
              kpi.icon === "Users" ? <Users className="w-5 h-5 text-purple-600" /> :
              <ShoppingCart className="w-5 h-5 text-green-600" />
            }
          />
        ))}
      </div>
    </div>
  )
}
