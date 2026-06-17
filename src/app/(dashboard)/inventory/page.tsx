import { KPICard } from "@/components/dashboard/kpi-card"
import { Button } from "@/components/ui/button"
import { Plus, Package, AlertTriangle, FileText, Truck } from "lucide-react"
import { mockKPICards } from "@/lib/mock-data"

export default function InventoryDashboardPage() {
  const kpis = mockKPICards.operations

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Inventory & Warehouse</h1>
          <p className="text-muted-foreground">Track stock levels, manage warehouses, and handle stock movements.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Plus className="w-4 h-4 mr-2" />Add Stock</Button>
          <Button><Plus className="w-4 h-4 mr-2" />Create PO</Button>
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
              kpi.icon === "Package" ? <Package className="w-5 h-5 text-blue-600" /> :
              kpi.icon === "AlertTriangle" ? <AlertTriangle className="w-5 h-5 text-red-600" /> :
              kpi.icon === "FileText" ? <FileText className="w-5 h-5 text-orange-600" /> :
              <Truck className="w-5 h-5 text-green-600" />
            }
          />
        ))}
      </div>
    </div>
  )
}
