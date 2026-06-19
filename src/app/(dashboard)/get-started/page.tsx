"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Check,
  Building2,
  DollarSign,
  Users,
  ShoppingCart,
  Puzzle,
  ArrowRight,
  Sparkles,
  CreditCard,
  Percent,
  Package,
  Truck,
  UserPlus,
  Shield,
  Bot,
  Mail,
  Phone,
  Globe,
  Upload,
  Layers,
  Target,
  FileText,
} from "lucide-react"

interface Step {
  id: string
  title: string
  description: string
  icon: React.ElementType
  completed: boolean
  link: string
}

const tabs = [
  { id: "organization", label: "Organization", icon: Building2 },
  { id: "financial", label: "Financial Operations", icon: DollarSign },
  { id: "sales", label: "Sales & CRM", icon: Target },
  { id: "operations", label: "Operations", icon: Package },
  { id: "team", label: "Team & HR", icon: Users },
  { id: "integrations", label: "Integrations & AI", icon: Puzzle },
]

const stepsByTab: Record<string, Step[]> = {
  organization: [
    {
      id: "company-profile",
      title: "Complete company profile",
      description: "Add company name, industry, size, and website",
      icon: Building2,
      completed: true,
      link: "/settings?tab=organization",
    },
    {
      id: "company-branding",
      title: "Upload company logo",
      description: "Set your brand logo for invoices and documents",
      icon: Upload,
      completed: false,
      link: "/settings?tab=organization",
    },
    {
      id: "company-address",
      title: "Set business address",
      description: "Add your registered business address and contact details",
      icon: Globe,
      completed: false,
      link: "/settings?tab=organization",
    },
  ],
  financial: [
    {
      id: "currency-tax",
      title: "Configure currency & tax settings",
      description: "Set default currency, tax rates, and fiscal year",
      icon: Percent,
      completed: false,
      link: "/settings?tab=billing",
    },
    {
      id: "payment-methods",
      title: "Set up payment methods",
      description: "Add bank accounts and payment gateways",
      icon: CreditCard,
      completed: false,
      link: "/finance/payments",
    },
    {
      id: "invoice-template",
      title: "Configure invoice template",
      description: "Customize invoice layout and numbering",
      icon: FileText,
      completed: false,
      link: "/finance/invoices",
    },
  ],
  sales: [
    {
      id: "pipeline-stages",
      title: "Define sales pipeline stages",
      description: "Set up your deal stages from lead to close",
      icon: Target,
      completed: false,
      link: "/sales/pipeline",
    },
    {
      id: "lead-sources",
      title: "Configure lead sources",
      description: "Add channels where your leads come from",
      icon: Users,
      completed: false,
      link: "/sales/leads",
    },
    {
      id: "products-services",
      title: "Add products & services",
      description: "Create your product catalog and pricing",
      icon: ShoppingCart,
      completed: false,
      link: "/inventory/products",
    },
  ],
  operations: [
    {
      id: "warehouse-setup",
      title: "Set up warehouses",
      description: "Add your warehouse locations and zones",
      icon: Package,
      completed: false,
      link: "/inventory/warehouses",
    },
    {
      id: "vendor-setup",
      title: "Add vendors & suppliers",
      description: "Register your procurement vendors",
      icon: Truck,
      completed: false,
      link: "/procurement/vendors",
    },
    {
      id: "initial-stock",
      title: "Add initial inventory",
      description: "Import or manually add your stock items",
      icon: Layers,
      completed: false,
      link: "/inventory/products",
    },
  ],
  team: [
    {
      id: "invite-users",
      title: "Invite team members",
      description: "Add users and assign roles",
      icon: UserPlus,
      completed: false,
      link: "/settings?tab=users",
    },
    {
      id: "set-roles",
      title: "Configure roles & permissions",
      description: "Define access levels for different roles",
      icon: Shield,
      completed: false,
      link: "/settings?tab=users",
    },
    {
      id: "departments",
      title: "Set up departments",
      description: "Create departments and assign managers",
      icon: Building2,
      completed: false,
      link: "/hr/employees",
    },
  ],
  integrations: [
    {
      id: "email-integration",
      title: "Connect email (Gmail/Outlook)",
      description: "Sync emails for communication tracking",
      icon: Mail,
      completed: false,
      link: "/settings?tab=integrations",
    },
    {
      id: "slack-integration",
      title: "Connect Slack",
      description: "Enable notifications and alerts",
      icon: Phone,
      completed: false,
      link: "/settings?tab=integrations",
    },
    {
      id: "ai-assistant",
      title: "Enable AI Assistant",
      description: "Turn on AI-powered insights and automation",
      icon: Bot,
      completed: false,
      link: "/ai",
    },
  ],
}

export default function GetStartedPage() {
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(
    new Set(
      Object.values(stepsByTab)
        .flat()
        .filter((s) => s.completed)
        .map((s) => s.id)
    )
  )

  const toggleStep = (tabId: string, stepId: string) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev)
      if (next.has(stepId)) {
        next.delete(stepId)
      } else {
        next.add(stepId)
      }
      return next
    })
  }

  const totalSteps = Object.values(stepsByTab).flat().length
  const completedCount = completedSteps.size
  const overallProgress = (completedCount / totalSteps) * 100

  const getTabProgress = (tabId: string) => {
    const tabSteps = stepsByTab[tabId]
    const tabCompleted = tabSteps.filter((s) => completedSteps.has(s.id)).length
    return { completed: tabCompleted, total: tabSteps.length }
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 rounded-full mb-4">
            <Sparkles className="h-7 w-7 text-blue-600" />
          </div>
          <h1 className="text-3xl font-semibold text-slate-900 mb-2">Get Started</h1>
          <p className="text-slate-500 text-base">Complete these steps to set up your account</p>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">
              {completedCount} of {totalSteps} completed
            </span>
            <span className="text-sm text-slate-500">{Math.round(overallProgress)}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        <Tabs defaultValue="organization">
          <TabsList className="flex flex-wrap w-full justify-start h-auto bg-transparent p-0 gap-1 mb-6">
            {tabs.map((tab) => {
              const progress = getTabProgress(tab.id)
              const isComplete = progress.completed === progress.total
              const Icon = tab.icon
              return (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 data-[state=active]:shadow-none text-slate-600 hover:bg-slate-50 transition-all"
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{tab.label}</span>
                  {isComplete && progress.total > 0 && (
                    <Check className="w-3.5 h-3.5 text-green-600" />
                  )}
                </TabsTrigger>
              )
            })}
          </TabsList>

          {Object.entries(stepsByTab).map(([tabId, steps]) => {
            const progress = getTabProgress(tabId)
            const tabProgressPercent = progress.total > 0 ? (progress.completed / progress.total) * 100 : 0

            return (
              <TabsContent key={tabId} value={tabId} className="space-y-3 mt-0">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-slate-500">
                    {progress.completed} of {progress.total} completed
                  </span>
                  <span className="text-sm text-slate-400">{Math.round(tabProgressPercent)}%</span>
                </div>
                <div className="h-1 bg-slate-100 rounded-full overflow-hidden mb-4">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-500"
                    style={{ width: `${tabProgressPercent}%` }}
                  />
                </div>

                {steps.map((step) => {
                  const isCompleted = completedSteps.has(step.id)
                  const Icon = step.icon
                  return (
                    <Card
                      key={step.id}
                      className={`border transition-all cursor-pointer hover:shadow-sm ${
                        isCompleted
                          ? "border-green-200 bg-green-50/40"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                      onClick={() => toggleStep(tabId, step.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                              isCompleted
                                ? "bg-green-100 text-green-600"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="h-5 w-5" />
                            ) : (
                              <Icon className="h-5 w-5" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="text-sm font-medium text-slate-900">{step.title}</h3>
                              {isCompleted && (
                                <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-200 text-xs hover:bg-green-100">
                                  Done
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">{step.description}</p>
                          </div>
                          <Link
                            href={step.link}
                            onClick={(e) => e.stopPropagation()}
                            className="shrink-0"
                          >
                            <Button
                              variant={isCompleted ? "secondary" : "default"}
                              size="sm"
                              className={isCompleted ? "" : "bg-blue-600 hover:bg-blue-700 text-white"}
                            >
                              {isCompleted ? "Review" : "Go"}
                              <ArrowRight className="ml-1 h-3 w-3" />
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </TabsContent>
            )
          })}
        </Tabs>
      </div>
    </div>
  )
}
