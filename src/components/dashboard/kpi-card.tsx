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
    <Card>
      <CardContent className="p-4 lg:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              {icon}
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{title}</p>
              <p className="text-2xl font-bold">{value}</p>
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
            <Minus className="w-4 h-4 text-muted-foreground" />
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
          <span className="text-sm text-muted-foreground">vs last month</span>
        </div>
      </CardContent>
    </Card>
  )
}
