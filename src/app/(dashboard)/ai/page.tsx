"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Bot, Send, Sparkles, Lightbulb, TrendingUp, AlertTriangle } from "lucide-react"

const suggestedPrompts = [
  "Show my pipeline by stage",
  "List overdue invoices",
  "Who are my top customers?",
  "Generate sales forecast",
  "What's our cash position?",
  "Show employees needing training",
]

const aiInsights = [
  { type: "opportunity", title: "Upsell Opportunity", description: "Acme Corp has used 90% of their license capacity. Consider offering an upgrade.", icon: TrendingUp },
  { type: "risk", title: "Churn Risk", description: "TechStart Inc hasn't engaged in 45 days. Schedule a check-in call.", icon: AlertTriangle },
  { type: "insight", title: "Revenue Insight", description: "Q3 revenue is projected to exceed target by 8% based on current pipeline.", icon: Lightbulb },
]

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<{ role: "user" | "ai"; content: string }[]>([
    { role: "ai", content: "Hello! I'm your Loopency AI assistant. I can help you analyze data, generate reports, find insights, and take actions across your business. What would you like to know?" },
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return
    setMessages([...messages, { role: "user", content: input }])
    setInput("")
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: "I'm analyzing your data now. In a production environment, I would query your database and provide real insights based on your business data." },
      ])
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">AI Assistant</h1>
        <p className="text-muted-foreground">Ask questions, get insights, and automate tasks with AI.</p>
      </div>

      {/* AI Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiInsights.map((insight, idx) => (
          <Card key={idx}>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <insight.icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">{insight.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chat Interface */}
      <Card className="flex-1 min-h-[400px] flex flex-col">
        <CardContent className="p-0 flex-1 flex flex-col">
          <div className="flex-1 p-4 space-y-4 overflow-y-auto">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
                {msg.role === "ai" && (
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                <div className={`max-w-[80%] p-3 rounded-lg text-sm ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-muted"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
          </div>

          {/* Suggested Prompts */}
          <div className="px-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  onClick={() => setInput(prompt)}
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  {prompt}
                </Button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about your business data..."
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1"
            />
            <Button onClick={handleSend}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
