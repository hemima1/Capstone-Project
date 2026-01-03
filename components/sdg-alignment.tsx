import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Briefcase, Heart, Users, Zap } from "lucide-react"

const sdgs = [
  {
    number: 4,
    icon: GraduationCap,
    title: "Quality Education",
    description: "Providing accessible tools and knowledge for ethical AI education",
    color: "text-red-600",
    bgColor: "bg-red-600/10",
    impact: "High",
  },
  {
    number: 8,
    icon: Briefcase,
    title: "Decent Work",
    description: "Ensuring fair and unbiased hiring practices through ethical AI",
    color: "text-rose-700",
    bgColor: "bg-rose-700/10",
    impact: "High",
  },
  {
    number: 3,
    icon: Heart,
    title: "Good Health",
    description: "Supporting equitable healthcare AI applications",
    color: "text-green-600",
    bgColor: "bg-green-600/10",
    impact: "Medium",
  },
  {
    number: 5,
    icon: Users,
    title: "Gender Equality",
    description: "Detecting and eliminating gender bias in AI systems",
    color: "text-orange-600",
    bgColor: "bg-orange-600/10",
    impact: "High",
  },
  {
    number: 10,
    icon: Users,
    title: "Reduced Inequalities",
    description: "Building AI systems that reduce rather than amplify inequalities",
    color: "text-pink-600",
    bgColor: "bg-pink-600/10",
    impact: "High",
  },
  {
    number: 7,
    icon: Zap,
    title: "Affordable Energy",
    description: "Optimizing AI efficiency for sustainable computing",
    color: "text-yellow-600",
    bgColor: "bg-yellow-600/10",
    impact: "Medium",
  },
]

export function SdgAlignment() {
  return (
    <section id="sdgs" className="py-20 md:py-32 bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge variant="outline" className="mb-4">
            UN Sustainable Development Goals
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Aligned with Global Goals
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our ethical AI framework directly supports multiple UN SDGs for a sustainable future
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sdgs.map((sdg) => {
            const Icon = sdg.icon
            return (
              <Card key={sdg.number} className="p-6 hover:shadow-lg transition-all hover:scale-105">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`${sdg.bgColor} ${sdg.color} w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg`}
                  >
                    {sdg.number}
                  </div>
                  <Badge variant={sdg.impact === "High" ? "default" : "secondary"} className="text-xs">
                    {sdg.impact} Impact
                  </Badge>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Icon className={`h-5 w-5 ${sdg.color}`} />
                  <h3 className="text-lg font-semibold">{sdg.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{sdg.description}</p>
              </Card>
            )
          })}
        </div>

        <div className="mt-12 max-w-3xl mx-auto">
          <Card className="p-6 md:p-8 bg-primary/5 border-primary/20">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-semibold">Join the Movement</h3>
              <p className="text-muted-foreground leading-relaxed">
                Be part of a global community building responsible AI solutions that align with sustainable development
                goals and create positive social impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Badge variant="outline" className="text-sm px-4 py-2">
                  500+ Organizations
                </Badge>
                <Badge variant="outline" className="text-sm px-4 py-2">
                  50+ Countries
                </Badge>
                <Badge variant="outline" className="text-sm px-4 py-2">
                  10,000+ Users
                </Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
