import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface KPICardProps {
  title: string
  value: string
  change: string
  changeType: "increase" | "decrease" | "neutral"
  icon: React.ReactNode
}

export function KPICard({ title, value, change, changeType, icon }: KPICardProps) {
  return (
    <Card className="border-slate-200">
      <CardContent className="p-4 lg:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              {icon}
            </div>
            <div>
              <p className="text-sm text-slate-500">{title}</p>
              <p className="text-2xl font-bold text-slate-900">{value}</p>
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1">
          {changeType === "increase" && (
            <ArrowUpRight className="w-4 h-4 text-green-600" />
          )}
          {changeType === "decrease" && (
            <ArrowDownRight className="w-4 h-4 text-red-600" />
          )}
          {changeType === "neutral" && (
            <Minus className="w-4 h-4 text-slate-400" />
          )}
          <span
            className={cn(
              "text-sm font-medium",
              changeType === "increase" && "text-green-600",
              changeType === "decrease" && "text-red-600"
            )}
          >
            {change}
          </span>
          <span className="text-sm text-slate-400">vs last month</span>
        </div>
      </CardContent>
    </Card>
  )
}
