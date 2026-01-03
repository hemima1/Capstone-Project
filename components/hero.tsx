"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  const scrollToDashboard = () => {
    const dashboardSection = document.getElementById("dashboard")
    if (dashboardSection) {
      dashboardSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 mb-8 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            <span>Ethics-First Data Science</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-balance">
            Building Responsible <span className="text-primary">AI Tools</span> for a Better Tomorrow
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Embed ethical considerations into every data science workflow. Our platform ensures fairness, transparency,
            and accountability at every step.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="gap-2 text-base px-8 w-full sm:w-auto" onClick={scrollToDashboard}>
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 bg-transparent w-full sm:w-auto">
              View Documentation
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-1">100%</div>
              <div className="text-sm text-muted-foreground">Transparent</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">AI-Safe</div>
              <div className="text-sm text-muted-foreground">By Design</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">Open</div>
              <div className="text-sm text-muted-foreground">Source Tools</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">SDG</div>
              <div className="text-sm text-muted-foreground">Aligned</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
