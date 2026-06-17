import { DataTable } from "@/components/dashboard/data-table"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

const mockLeads = [
  { name: "Acme Corp", contact: "John Smith", email: "john@acme.com", phone: "+1 555-0101", status: "new", source: "Website", created: "2026-06-15" },
  { name: "GlobalTech", contact: "Jane Doe", email: "jane@globaltech.com", phone: "+1 555-0102", status: "contacted", source: "Referral", created: "2026-06-14" },
  { name: "Innovate LLC", contact: "Bob Johnson", email: "bob@innovate.com", phone: "+1 555-0103", status: "qualified", source: "LinkedIn", created: "2026-06-13" },
  { name: "Future Systems", contact: "Alice Brown", email: "alice@future.com", phone: "+1 555-0104", status: "new", source: "Cold Call", created: "2026-06-12" },
  { name: "Smart Solutions", contact: "Charlie Wilson", email: "charlie@smart.com", phone: "+1 555-0105", status: "contacted", source: "Trade Show", created: "2026-06-11" },
]

const leadColumns = [
  { key: "name", header: "Company" },
  { key: "contact", header: "Contact" },
  { key: "email", header: "Email" },
  { key: "phone", header: "Phone" },
  { key: "status", header: "Status" },
  { key: "source", header: "Source" },
  { key: "created", header: "Created" },
]

export default function LeadsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Leads</h1>
          <p className="text-muted-foreground">Track and manage your sales leads.</p>
        </div>
        <Button><Plus className="w-4 h-4 mr-2" />New Lead</Button>
      </div>

      <DataTable title="All Leads" columns={leadColumns} data={mockLeads} statusColumn="status" />
    </div>
  )
}
