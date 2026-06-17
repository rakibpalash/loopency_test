import { Phone, Mail, Calendar, CheckSquare, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Activity {
  id: string
  type: string
  subject: string
  time: string
  user: string
}

interface ActivityFeedProps {
  activities: Activity[]
}

const iconMap: Record<string, React.ReactNode> = {
  call: <Phone className="w-4 h-4 text-blue-600" />,
  email: <Mail className="w-4 h-4 text-blue-600" />,
  meeting: <Calendar className="w-4 h-4 text-blue-600" />,
  task: <CheckSquare className="w-4 h-4 text-blue-600" />,
  deal: <TrendingUp className="w-4 h-4 text-blue-600" />,
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <Card className="border-slate-200">
      <CardHeader>
        <CardTitle className="text-slate-900">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <div className="p-2 bg-blue-50 rounded-lg mt-0.5">
                {iconMap[activity.type] || <Phone className="w-4 h-4 text-blue-600" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{activity.subject}</p>
                <p className="text-xs text-slate-500">
                  {activity.user} &middot; {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
