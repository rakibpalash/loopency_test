"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Download,
  Plus,
  MoreHorizontal,
  Filter,
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Search,
} from "lucide-react"

const avatarColors = [
  "bg-emerald-500",
  "bg-blue-500",
  "bg-orange-500",
  "bg-purple-500",
  "bg-teal-500",
  "bg-pink-500",
]

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

const getAvatarColor = (name: string) => {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return avatarColors[Math.abs(hash) % avatarColors.length]
}

const mockLeads = [
  {
    id: "1",
    name: "John Smith",
    company: "Acme Corp",
    email: "john.smith@acme.com",
    phone: "+1 (555) 123-4567",
    stage: "New",
    source: "Website",
    owner: "Alice Smith",
    created: "May 20, 2025",
  },
  {
    id: "2",
    name: "Maria Johnson",
    company: "Beta Ltd.",
    email: "maria.johnson@beta.com",
    phone: "+1 (555) 234-5678",
    stage: "Contacted",
    source: "Referral",
    owner: "David Miller",
    created: "May 20, 2025",
  },
  {
    id: "3",
    name: "Robert Williams",
    company: "Gamma Inc.",
    email: "robert.williams@gamma.com",
    phone: "+1 (555) 345-6789",
    stage: "Qualified",
    source: "Social Media",
    owner: "Alice Smith",
    created: "May 19, 2025",
  },
  {
    id: "4",
    name: "Sarah Lee",
    company: "Delta Co.",
    email: "sarah.lee@delta.com",
    phone: "+1 (555) 456-7890",
    stage: "Proposal",
    source: "Email Campaign",
    owner: "David Miller",
    created: "May 19, 2025",
  },
  {
    id: "5",
    name: "Thomas Davis",
    company: "Epsilon LLC",
    email: "thomas.davis@epsilon.com",
    phone: "+1 (555) 567-8901",
    stage: "Negotiation",
    source: "Website",
    owner: "Mike Brown",
    created: "May 18, 2025",
  },
  {
    id: "6",
    name: "Emily Wilson",
    company: "Zeta Solutions",
    email: "emily.wilson@zeta.com",
    phone: "+1 (555) 678-9012",
    stage: "Qualified",
    source: "Referral",
    owner: "Alice Smith",
    created: "May 18, 2025",
  },
  {
    id: "7",
    name: "Alex Lee",
    company: "Eta Technologies",
    email: "alex.lee@eta.com",
    phone: "+1 (555) 789-0123",
    stage: "New",
    source: "Trade Show",
    owner: "Mike Brown",
    created: "May 17, 2025",
  },
  {
    id: "8",
    name: "Natalie Clark",
    company: "Theta Systems",
    email: "natalie.clark@theta.com",
    phone: "+1 (555) 890-1234",
    stage: "Lost",
    source: "Cold Call",
    owner: "David Miller",
    created: "May 17, 2025",
  },
]

const stageStyles: Record<string, { light: string; dark: string }> = {
  New: {
    light: "bg-blue-100 text-blue-800 border-blue-200",
    dark: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  },
  Contacted: {
    light: "bg-purple-100 text-purple-800 border-purple-200",
    dark: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  },
  Qualified: {
    light: "bg-emerald-100 text-emerald-800 border-emerald-200",
    dark: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  },
  Proposal: {
    light: "bg-amber-100 text-amber-800 border-amber-200",
    dark: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  },
  Negotiation: {
    light: "bg-orange-100 text-orange-800 border-orange-200",
    dark: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  },
  Lost: {
    light: "bg-red-100 text-red-800 border-red-200",
    dark: "bg-red-500/20 text-red-300 border-red-500/30",
  },
}

const tabs = ["All Leads", "New Leads", "Qualified Leads", "Lost Leads", "Lead Board", "Import Leads"]

export default function LeadsPage() {
  const [activeTab, setActiveTab] = useState("All Leads")
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())

  const toggleRow = (id: string) => {
    setSelectedRows((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleAll = () => {
    if (selectedRows.size === mockLeads.length) {
      setSelectedRows(new Set())
    } else {
      setSelectedRows(new Set(mockLeads.map((l) => l.id)))
    }
  }

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen transition-colors duration-200">
      {/* Page Header */}
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Leads</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Manage and track your leads from initial capture to qualification.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 bg-transparent"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
              Import Leads
            </Button>
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
              <Plus className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
              New Lead
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="More actions"
            >
              <MoreHorizontal className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1 overflow-x-auto" role="tablist" aria-label="Lead views">
          {tabs.map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 ${
                activeTab === tab
                  ? "border-emerald-500 text-emerald-600 dark:text-emerald-400"
                  : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Toolbar */}
      <div className="px-6 py-3 flex items-center gap-2 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search leads by name, email, company..."
            className="w-full h-8 pl-9 pr-3 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:focus:ring-blue-500"
            aria-label="Search leads"
          />
        </div>

        <select
          className="h-8 px-3 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 appearance-none cursor-pointer"
          aria-label="Filter by lead source"
        >
          <option>Lead Source</option>
        </select>
        <select
          className="h-8 px-3 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 appearance-none cursor-pointer"
          aria-label="Filter by lead stage"
        >
          <option>Lead Stage</option>
        </select>
        <select
          className="h-8 px-3 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 appearance-none cursor-pointer"
          aria-label="Filter by owner"
        >
          <option>Owner</option>
        </select>

        <div className="flex-1" />

        <Button
          variant="outline"
          size="sm"
          className="border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 bg-transparent h-8"
        >
          <Filter className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
          Filters
        </Button>

        <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-md overflow-hidden">
          <button
            className="h-8 px-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            aria-label="List view"
            aria-pressed="true"
          >
            <List className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            className="h-8 px-2 bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 border-l border-slate-300 dark:border-slate-700"
            aria-label="Grid view"
            aria-pressed="false"
          >
            <Grid3X3 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            className="h-8 px-2 bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 border-l border-slate-300 dark:border-slate-700"
            aria-label="Add view"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <select
          className="h-8 px-3 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 appearance-none cursor-pointer"
          aria-label="Sort order"
        >
          <option>Newest First</option>
        </select>
      </div>

      {/* Data Table */}
      <div className="px-6 pb-4">
        <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                  <th className="w-10 px-3 py-3">
                    <input
                      type="checkbox"
                      checked={selectedRows.size === mockLeads.length && mockLeads.length > 0}
                      onChange={toggleAll}
                      className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-blue-600 focus:ring-blue-500 focus:ring-offset-0 dark:focus:ring-offset-slate-900"
                      aria-label="Select all leads"
                    />
                  </th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Lead Name
                  </th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Company
                  </th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden md:table-cell">
                    Email
                  </th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden lg:table-cell">
                    Phone
                  </th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Lead Stage
                  </th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden xl:table-cell">
                    Lead Source
                  </th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden lg:table-cell">
                    Owner
                  </th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden xl:table-cell">
                    Created On
                  </th>
                  <th className="w-10 px-3 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors"
                  >
                    <td className="px-3 py-3">
                      <input
                        type="checkbox"
                        checked={selectedRows.has(lead.id)}
                        onChange={() => toggleRow(lead.id)}
                        className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-blue-600 focus:ring-blue-500 focus:ring-offset-0 dark:focus:ring-offset-slate-950"
                        aria-label={`Select ${lead.name}`}
                      />
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-7 h-7 rounded-full ${getAvatarColor(lead.name)} flex items-center justify-center text-white text-xs font-medium shrink-0`}
                          aria-hidden="true"
                        >
                          {getInitials(lead.name)}
                        </div>
                        <span className="text-sm text-slate-900 dark:text-slate-200 font-medium">{lead.name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-sm text-slate-700 dark:text-slate-300">{lead.company}</td>
                    <td className="px-3 py-3 text-sm text-slate-500 dark:text-slate-400 hidden md:table-cell">{lead.email}</td>
                    <td className="px-3 py-3 text-sm text-slate-500 dark:text-slate-400 hidden lg:table-cell">{lead.phone}</td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded text-xs font-medium border ${
                          stageStyles[lead.stage]?.light || "bg-slate-100 text-slate-700 border-slate-200"
                        } dark:${stageStyles[lead.stage]?.dark || "bg-slate-800 text-slate-300 border-slate-700"}`}
                      >
                        {lead.stage}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-sm text-slate-700 dark:text-slate-300 hidden xl:table-cell">{lead.source}</td>
                    <td className="px-3 py-3 hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 text-[10px] font-medium shrink-0" aria-hidden="true">
                          {getInitials(lead.owner)}
                        </div>
                        <span className="text-sm text-slate-700 dark:text-slate-300">{lead.owner}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-sm text-slate-500 dark:text-slate-400 hidden xl:table-cell">{lead.created}</td>
                    <td className="px-3 py-3">
                      <button
                        className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                        aria-label={`Actions for ${lead.name}`}
                      >
                        <MoreVertical className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-3">
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Showing <span className="text-slate-700 dark:text-slate-300 font-medium">1</span> to{" "}
            <span className="text-slate-700 dark:text-slate-300 font-medium">8</span> of{" "}
            <span className="text-slate-700 dark:text-slate-300 font-medium">1,245</span> leads
          </span>
          <nav className="flex items-center gap-1" aria-label="Pagination">
            <button
              className="w-8 h-8 flex items-center justify-center rounded-md border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Previous page"
              disabled
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              className="w-8 h-8 flex items-center justify-center rounded-md bg-emerald-600 text-white text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
              aria-label="Page 1, current page"
              aria-current="page"
            >
              1
            </button>
            <button
              className="w-8 h-8 flex items-center justify-center rounded-md border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Page 2"
            >
              2
            </button>
            <button
              className="w-8 h-8 flex items-center justify-center rounded-md border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Page 3"
            >
              3
            </button>
            <button
              className="w-8 h-8 flex items-center justify-center rounded-md border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="More pages"
            >
              ...
            </button>
            <button
              className="w-8 h-8 flex items-center justify-center rounded-md border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Page 156"
            >
              156
            </button>
            <button
              className="w-8 h-8 flex items-center justify-center rounded-md border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      </div>
    </div>
  )
}
