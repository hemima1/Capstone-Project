"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BarChart3, FileSearch, AlertTriangle, CheckCircle, Activity, Zap } from "lucide-react"

const features = [
  {
    icon: BarChart3,
    title: "Bias Detection",
    description: "Automatically identify and measure bias in datasets and model predictions",
    tags: ["Fairness", "Analytics"],
    metrics: "98% accuracy",
  },
  {
    icon: FileSearch,
    title: "Explainability Engine",
    description: "Generate clear explanations for model decisions and predictions",
    tags: ["Transparency", "Trust"],
    metrics: "Real-time",
  },
  {
    icon: AlertTriangle,
    title: "Risk Assessment",
    description: "Evaluate ethical risks and potential harms before deployment",
    tags: ["Safety", "Compliance"],
    metrics: "Multi-dimensional",
  },
  {
    icon: CheckCircle,
    title: "Compliance Checker",
    description: "Ensure adherence to GDPR, AI Act, and other regulations",
    tags: ["Legal", "Governance"],
    metrics: "Auto-updated",
  },
  {
    icon: Activity,
    title: "Fairness Metrics",
    description: "Track and monitor fairness indicators across demographic groups",
    tags: ["Equity", "Monitoring"],
    metrics: "Live dashboard",
  },
  {
    icon: Zap,
    title: "Quick Audit",
    description: "Generate comprehensive ethics reports in seconds",
    tags: ["Efficiency", "Documentation"],
    metrics: "<1 min",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Powerful Tools for Ethical AI
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Everything you need to build responsible data science solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-primary/10 text-primary w-12 h-12 rounded-lg flex items-center justify-center">
                    <Icon className="h-6 w-6" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.metrics}
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{feature.description}</p>
                <div className="flex flex-wrap gap-2">
                  {feature.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            Explore All Features
          </Button>
        </div>
      </div>
    </section>
  )
}
