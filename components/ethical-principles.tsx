"use client"

import { Card } from "@/components/ui/card"
import { Shield, Eye, Scale, Users, Lock, FileCheck } from "lucide-react"
import { useState } from "react"

const principles = [
  {
    icon: Shield,
    title: "Fairness & Equity",
    description: "Ensure algorithms treat all individuals and groups fairly, preventing bias and discrimination.",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Make AI decisions explainable and understandable to all stakeholders.",
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
  {
    icon: Scale,
    title: "Accountability",
    description: "Establish clear responsibility for AI systems and their outcomes.",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Users,
    title: "Human-Centered",
    description: "Prioritize human welfare and rights in all AI development processes.",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    icon: Lock,
    title: "Privacy Protection",
    description: "Safeguard personal data and respect individual privacy rights.",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
  },
  {
    icon: FileCheck,
    title: "Compliance",
    description: "Adhere to regulations and ethical guidelines across jurisdictions.",
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
  },
]

export function EthicalPrinciples() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="principles" className="py-20 md:py-32 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Ethics at Every Step
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our framework embeds ethical principles throughout the entire data science lifecycle
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {principles.map((principle, index) => {
            const Icon = principle.icon
            return (
              <Card
                key={index}
                className={`p-6 transition-all duration-300 cursor-pointer ${
                  hoveredIndex === index ? "scale-105 shadow-lg border-primary" : ""
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`${principle.bgColor} ${principle.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{principle.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{principle.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
