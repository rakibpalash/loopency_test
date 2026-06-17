export interface KPICard {
  title: string
  value: string
  change: string
  changeType: "increase" | "decrease" | "neutral"
  icon: string
}

export interface DashboardUser {
  id: string
  name: string
  email: string
  role: string
  department?: string
  avatar?: string
}

export const mockKPICards: Record<string, KPICard[]> = {
  executive: [
    { title: "Revenue YTD", value: "$2.4M", change: "+12.5%", changeType: "increase", icon: "DollarSign" },
    { title: "Pipeline", value: "$8.1M", change: "+8.2%", changeType: "increase", icon: "TrendingUp" },
    { title: "Customers", value: "1,248", change: "+3.1%", changeType: "increase", icon: "Users" },
    { title: "Cash Position", value: "$892K", change: "-2.4%", changeType: "decrease", icon: "Wallet" },
    { title: "Profit Margin", value: "24.8%", change: "+1.2%", changeType: "increase", icon: "Percent" },
  ],
  sales: [
    { title: "Quota vs Actual", value: "78%", change: "+5.2%", changeType: "increase", icon: "Target" },
    { title: "Pipeline Value", value: "$3.2M", change: "+12.1%", changeType: "increase", icon: "TrendingUp" },
    { title: "Win Rate", value: "32%", change: "-2.1%", changeType: "decrease", icon: "Activity" },
    { title: "Activities", value: "47", change: "+8", changeType: "increase", icon: "Phone" },
  ],
  finance: [
    { title: "Cash Position", value: "$892K", change: "-2.4%", changeType: "decrease", icon: "Wallet" },
    { title: "Overdue Invoices", value: "$124K", change: "-15%", changeType: "increase", icon: "AlertTriangle" },
    { title: "Bills to Pay", value: "$87K", change: "+5%", changeType: "decrease", icon: "Receipt" },
    { title: "Gross Margin", value: "42.3%", change: "+0.8%", changeType: "increase", icon: "Percent" },
  ],
  hr: [
    { title: "Total Employees", value: "156", change: "+3", changeType: "increase", icon: "Users" },
    { title: "Open Positions", value: "12", change: "-2", changeType: "increase", icon: "UserPlus" },
    { title: "Turnover Rate", value: "8.2%", change: "-1.1%", changeType: "increase", icon: "TrendingDown" },
    { title: "Utilization", value: "87%", change: "+2%", changeType: "increase", icon: "Activity" },
  ],
  operations: [
    { title: "Stock Value", value: "$1.2M", change: "+3.2%", changeType: "increase", icon: "Package" },
    { title: "Low Stock Items", value: "23", change: "-5", changeType: "increase", icon: "AlertTriangle" },
    { title: "Pending POs", value: "18", change: "+4", changeType: "decrease", icon: "FileText" },
    { title: "On-time Delivery", value: "94%", change: "+1.2%", changeType: "increase", icon: "Truck" },
  ],
}

export const mockActivities = [
  { id: "1", type: "call", subject: "Follow-up with Acme Corp", time: "10 min ago", user: "John Doe" },
  { id: "2", type: "email", subject: "Quote sent to TechStart Inc", time: "25 min ago", user: "Sarah Chen" },
  { id: "3", type: "meeting", subject: "Product demo with GlobalTech", time: "1 hour ago", user: "Mike Johnson" },
  { id: "4", type: "task", subject: "Prepare proposal for DataFlow", time: "2 hours ago", user: "Emily Davis" },
  { id: "5", type: "deal", subject: "Deal closed: CloudSys - $45,000", time: "3 hours ago", user: "John Doe" },
]

export const mockPipelineStages = [
  { name: "Qualification", value: 850000, count: 12, probability: 20 },
  { name: "Needs Analysis", value: 1200000, count: 8, probability: 40 },
  { name: "Proposal", value: 950000, count: 5, probability: 60 },
  { name: "Negotiation", value: 680000, count: 3, probability: 80 },
  { name: "Closed Won", value: 420000, count: 4, probability: 100 },
]

export const mockRecentDeals = [
  { id: "1", name: "CloudSys Enterprise License", value: 45000, stage: "Closed Won", closeDate: "2025-06-15", owner: "John Doe" },
  { id: "2", name: "TechStart Annual Contract", value: 28000, stage: "Negotiation", closeDate: "2025-06-20", owner: "Sarah Chen" },
  { id: "3", name: "GlobalTech Integration Project", value: 120000, stage: "Proposal", closeDate: "2025-07-01", owner: "Mike Johnson" },
  { id: "4", name: "DataFlow Platform Migration", value: 75000, stage: "Needs Analysis", closeDate: "2025-07-15", owner: "Emily Davis" },
  { id: "5", name: "Acme Corp Support Renewal", value: 15000, stage: "Qualification", closeDate: "2025-08-01", owner: "John Doe" },
]

export const mockLeaderboard = [
  { rank: 1, name: "Sarah Chen", revenue: 285000, quota: 300000, deals: 12, winRate: 42 },
  { rank: 2, name: "John Doe", revenue: 245000, quota: 300000, deals: 10, winRate: 38 },
  { rank: 3, name: "Mike Johnson", revenue: 198000, quota: 250000, deals: 8, winRate: 35 },
  { rank: 4, name: "Emily Davis", revenue: 175000, quota: 250000, deals: 7, winRate: 30 },
  { rank: 5, name: "Alex Turner", revenue: 142000, quota: 200000, deals: 6, winRate: 28 },
]
