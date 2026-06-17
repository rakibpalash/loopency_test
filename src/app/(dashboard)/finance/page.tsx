import { KPICard } from "@/components/dashboard/kpi-card"
import { Button } from "@/components/ui/button"
import { Plus, DollarSign, Wallet, Receipt, AlertTriangle, Percent } from "lucide-react"
import { mockKPICards } from "@/lib/mock-data"

export default function FinanceDashboardPage() {
  const kpis = mockKPICards.finance

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Finance & Accounting</h1>
          <p className="text-muted-foreground">Manage invoices, bills, payments, and financial reporting.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Plus className="w-4 h-4 mr-2" />Create Invoice</Button>
          <Button><Plus className="w-4 h-4 mr-2" />Record Payment</Button>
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
              kpi.icon === "Wallet" ? <Wallet className="w-5 h-5 text-blue-600" /> :
              kpi.icon === "AlertTriangle" ? <AlertTriangle className="w-5 h-5 text-red-600" /> :
              kpi.icon === "Receipt" ? <Receipt className="w-5 h-5 text-orange-600" /> :
              <Percent className="w-5 h-5 text-green-600" />
            }
          />
        ))}
      </div>
    </div>
  )
}
