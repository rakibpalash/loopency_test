"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Check, ArrowRight, Zap, Globe2, Building2, CheckCircle2 } from "lucide-react"

const countries = [
  { code: "US", name: "United States", currency: "USD", timezone: "America/New_York", language: "English" },
  { code: "GB", name: "United Kingdom", currency: "GBP", timezone: "Europe/London", language: "English" },
  { code: "CA", name: "Canada", currency: "CAD", timezone: "America/Toronto", language: "English" },
  { code: "AU", name: "Australia", currency: "AUD", timezone: "Australia/Sydney", language: "English" },
  { code: "DE", name: "Germany", currency: "EUR", timezone: "Europe/Berlin", language: "German" },
  { code: "FR", name: "France", currency: "EUR", timezone: "Europe/Paris", language: "French" },
  { code: "NL", name: "Netherlands", currency: "EUR", timezone: "Europe/Amsterdam", language: "Dutch" },
  { code: "SE", name: "Sweden", currency: "SEK", timezone: "Europe/Stockholm", language: "Swedish" },
  { code: "SG", name: "Singapore", currency: "SGD", timezone: "Asia/Singapore", language: "English" },
  { code: "JP", name: "Japan", currency: "JPY", timezone: "Asia/Tokyo", language: "Japanese" },
  { code: "KR", name: "South Korea", currency: "KRW", timezone: "Asia/Seoul", language: "Korean" },
  { code: "IN", name: "India", currency: "INR", timezone: "Asia/Kolkata", language: "English" },
  { code: "AE", name: "United Arab Emirates", currency: "AED", timezone: "Asia/Dubai", language: "English" },
  { code: "SA", name: "Saudi Arabia", currency: "SAR", timezone: "Asia/Riyadh", language: "Arabic" },
  { code: "BR", name: "Brazil", currency: "BRL", timezone: "America/Sao_Paulo", language: "Portuguese" },
  { code: "MX", name: "Mexico", currency: "MXN", timezone: "America/Mexico_City", language: "Spanish" },
  { code: "ES", name: "Spain", currency: "EUR", timezone: "Europe/Madrid", language: "Spanish" },
  { code: "IT", name: "Italy", currency: "EUR", timezone: "Europe/Rome", language: "Italian" },
  { code: "CH", name: "Switzerland", currency: "CHF", timezone: "Europe/Zurich", language: "German" },
  { code: "NZ", name: "New Zealand", currency: "NZD", timezone: "Pacific/Auckland", language: "English" },
  { code: "IE", name: "Ireland", currency: "EUR", timezone: "Europe/Dublin", language: "English" },
  { code: "PL", name: "Poland", currency: "PLN", timezone: "Europe/Warsaw", language: "Polish" },
  { code: "ZA", name: "South Africa", currency: "ZAR", timezone: "Africa/Johannesburg", language: "English" },
  { code: "NG", name: "Nigeria", currency: "NGN", timezone: "Africa/Lagos", language: "English" },
  { code: "KE", name: "Kenya", currency: "KES", timezone: "Africa/Nairobi", language: "English" },
  { code: "MY", name: "Malaysia", currency: "MYR", timezone: "Asia/Kuala_Lumpur", language: "English" },
  { code: "TH", name: "Thailand", currency: "THB", timezone: "Asia/Bangkok", language: "Thai" },
  { code: "PH", name: "Philippines", currency: "PHP", timezone: "Asia/Manila", language: "English" },
  { code: "ID", name: "Indonesia", currency: "IDR", timezone: "Asia/Jakarta", language: "Indonesian" },
  { code: "VN", name: "Vietnam", currency: "VND", timezone: "Asia/Ho_Chi_Minh", language: "Vietnamese" },
]

const industryTypes = [
  "Technology & Software", "Manufacturing", "Retail & E-commerce", "Healthcare & Pharma",
  "Education & Training", "Financial Services", "Real Estate", "Construction & Engineering",
  "Hospitality & Tourism", "Transportation & Logistics", "Agriculture & Food",
  "Media & Entertainment", "Professional Services", "Non-Profit & NGO",
  "Government & Public Sector", "Energy & Utilities", "Telecommunications",
  "Automotive", "Fashion & Apparel", "Other",
]

const coreModules = [
  "Sales", "Procurement", "Purchases", "Inventory", "Banking",
  "Subscription Billing", "Projects & Time Sheets", "Accounting",
  "Budgeting", "Reports & Analytics",
]

const optionalModules = {
  operations: [
    { id: "manufacturing", name: "Manufacturing", description: "Manage production, work orders, and operations." },
    { id: "retail", name: "Retail Store", description: "Manage sales and operations for your retail store." },
    { id: "distribution", name: "Distribution", description: "Organize sales regions, routes, and beat operations." },
  ],
  peopleOperations: [
    { id: "payroll", name: "Payroll", description: "Manage payroll, statutory liabilities, and tax declarations." },
    { id: "travel", name: "Travel & Expense", description: "Manage trips, expenses, and employee reimbursements." },
  ],
}

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    organizationName: "",
    country: "",
    state: "",
    industryType: "",
    taxRegistered: false,
    termsAccepted: false,
    enabledModules: [] as string[],
    mapsTermsAccepted: false,
  })

  const selectedCountry = countries.find((c) => c.code === formData.country)
  const needsMapsTerms = formData.enabledModules.includes("travel")

  const updateField = (field: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleModule = (moduleId: string) => {
    setFormData((prev) => ({
      ...prev,
      enabledModules: prev.enabledModules.includes(moduleId)
        ? prev.enabledModules.filter((m) => m !== moduleId)
        : [...prev.enabledModules, moduleId],
    }))
  }

  const canProceedStep1 = formData.organizationName.trim() && formData.country && formData.state.trim() && formData.industryType && formData.termsAccepted
  const canProceedStep2 = !needsMapsTerms || formData.mapsTermsAccepted

  const handleContinue = () => {
    if (step === 1) {
      setStep(2)
    } else {
      router.push("/get-started")
    }
  }

  const handleBack = () => {
    if (step === 2) setStep(1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-blue-50">
      {step === 1 ? (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="w-full max-w-lg">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <Globe2 className="h-6 w-6 text-blue-600" />
              </div>
              <p className="text-sm text-slate-500 mb-1">Welcome aboard!</p>
              <h1 className="text-2xl font-semibold text-slate-900">Tell us more about your business</h1>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="orgName" className="text-sm text-slate-700">
                  Organization Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="orgName"
                  placeholder="Acme Corporation"
                  value={formData.organizationName}
                  onChange={(e) => updateField("organizationName", e.target.value)}
                  className="border-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm text-slate-700">
                    Country <span className="text-red-500">*</span>
                  </Label>
                  <Select value={formData.country} onValueChange={(v) => { updateField("country", v); updateField("state", "") }}>
                    <SelectTrigger className="border-slate-300">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent className="max-h-64">
                      {countries.map((c) => (
                        <SelectItem key={c.code} value={c.code}>{c.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm text-slate-700">
                    State / Province <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    placeholder={selectedCountry ? `e.g. California` : "Select a country first"}
                    value={formData.state}
                    onChange={(e) => updateField("state", e.target.value)}
                    className="border-slate-300"
                    disabled={!selectedCountry}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm text-slate-700">
                  Industry Type <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.industryType} onValueChange={(v) => updateField("industryType", v)}>
                  <SelectTrigger className="border-slate-300">
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent className="max-h-64">
                    {industryTypes.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedCountry && (
                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <Label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                    Regional Settings
                  </Label>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <p className="text-xs text-slate-400 mb-1">Currency</p>
                      <p className="text-sm font-medium text-slate-700">{selectedCountry.currency}</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3">
                      <p className="text-xs text-slate-400 mb-1">Time Zone</p>
                      <p className="text-sm font-medium text-slate-700">{selectedCountry.timezone.split("/")[1]?.replace("_", " ") || selectedCountry.timezone}</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3">
                      <p className="text-xs text-slate-400 mb-1">Language</p>
                      <p className="text-sm font-medium text-slate-700">{selectedCountry.language}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-2 pt-2">
                <Checkbox
                  id="tax"
                  checked={formData.taxRegistered}
                  onCheckedChange={(v) => updateField("taxRegistered", v)}
                />
                <Label htmlFor="tax" className="text-sm text-slate-600 cursor-pointer">
                  Is this business registered for tax (VAT/GST/Sales Tax)?
                </Label>
              </div>

              <div className="flex items-center space-x-2 pt-2 border-t border-slate-100">
                <Checkbox
                  id="terms"
                  checked={formData.termsAccepted}
                  onCheckedChange={(v) => updateField("termsAccepted", v)}
                />
                <Label htmlFor="terms" className="text-sm text-slate-600 cursor-pointer">
                  I agree to the <span className="text-blue-600 underline">Terms of Service</span> and <span className="text-blue-600 underline">Privacy Policy</span>
                </Label>
              </div>

              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-10"
                disabled={!canProceedStep1}
                onClick={handleContinue}
              >
                Continue <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-screen flex">
          <div className="w-1/2 bg-gradient-to-br from-slate-50 to-white p-12 flex flex-col justify-center border-r border-slate-100">
            <div className="max-w-md">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center mb-6">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-semibold text-slate-900 mb-6">
                We&apos;ve enabled the core modules for you
              </h2>
              <div className="space-y-1">
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1">
                  <Zap className="h-3 w-3 text-amber-500" /> Enabled by default
                </p>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                  {coreModules.map((mod) => (
                    <div key={mod} className="flex items-center gap-2 text-sm text-slate-600">
                      <Check className="h-4 w-4 text-green-500 shrink-0" />
                      <span>{mod}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span>& more</span>
                  </div>
                </div>
              </div>
              <div className="mt-8 p-3 bg-blue-50 border-l-2 border-blue-500 rounded-r text-sm text-slate-600">
                <span className="font-medium text-blue-700">Note:</span> You can configure these modules any time later from <span className="font-medium">Settings → Configure Modules</span>.
              </div>
            </div>
          </div>

          <div className="w-1/2 bg-white p-12 flex flex-col">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-900 mb-6">Enable Your Business-Specific Modules</h3>

              <div className="space-y-6">
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">Operations</p>
                  <div className="space-y-3">
                    {optionalModules.operations.map((mod) => (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                          formData.enabledModules.includes(mod.id)
                            ? "border-blue-500 bg-blue-50/50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 ${
                            formData.enabledModules.includes(mod.id)
                              ? "bg-blue-600 border-blue-600"
                              : "border-slate-300"
                          }`}>
                            {formData.enabledModules.includes(mod.id) && (
                              <Check className="h-3 w-3 text-white" />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900">{mod.name}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{mod.description}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">People Operations</p>
                  <div className="space-y-3">
                    {optionalModules.peopleOperations.map((mod) => (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                          formData.enabledModules.includes(mod.id)
                            ? "border-blue-500 bg-blue-50/50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 ${
                            formData.enabledModules.includes(mod.id)
                              ? "bg-blue-600 border-blue-600"
                              : "border-slate-300"
                          }`}>
                            {formData.enabledModules.includes(mod.id) && (
                              <Check className="h-3 w-3 text-white" />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900">{mod.name}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{mod.description}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {needsMapsTerms && (
                  <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <p className="text-sm font-medium text-slate-900 mb-2">Maps Functionalities Terms</p>
                    <p className="text-xs text-slate-500 leading-relaxed mb-3">
                      Certain functionalities within Loopency, including but not limited to mileage tracking and route optimization rely on mapping and location data powered by Google Maps. You acknowledge and agree that your use of these Maps Functionalities is governed by Google Maps Platform Terms of Service and Google Privacy Policy.
                    </p>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="mapsTerms"
                        checked={formData.mapsTermsAccepted}
                        onCheckedChange={(v) => updateField("mapsTermsAccepted", v)}
                      />
                      <Label htmlFor="mapsTerms" className="text-xs text-slate-600 cursor-pointer">
                        I agree to the terms and conditions of using this feature
                      </Label>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <Button
                variant="outline"
                className="h-10 px-6"
                onClick={handleBack}
              >
                Back
              </Button>
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium h-10 px-8"
                disabled={!canProceedStep2}
                onClick={handleContinue}
              >
                Continue <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
