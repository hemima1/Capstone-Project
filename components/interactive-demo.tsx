"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { AlertCircle, CheckCircle2, TrendingUp } from "lucide-react"
import { useState } from "react"

export function InteractiveDemo() {
  const [biasScore, setBiasScore] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const runAnalysis = () => {
    setIsAnalyzing(true)
    setBiasScore(0)

    const interval = setInterval(() => {
      setBiasScore((prev) => {
        if (prev >= 87) {
          clearInterval(interval)
          setIsAnalyzing(false)
          return 87
        }
        return prev + 3
      })
    }, 50)
  }

  return (
    <section id="demo" className="py-20 md:py-32 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            See Ethics in Action
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Experience how our tools identify and address ethical concerns in real-time
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="bias" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="bias">Bias Detection</TabsTrigger>
              <TabsTrigger value="fairness">Fairness Metrics</TabsTrigger>
              <TabsTrigger value="explainability">Explainability</TabsTrigger>
            </TabsList>

            <TabsContent value="bias" className="space-y-6">
              <Card className="p-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-2">Automated Bias Analysis</h3>
                    <p className="text-muted-foreground">
                      Upload your dataset and our AI will scan for potential biases across protected attributes
                    </p>
                  </div>

                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center bg-muted/30">
                    <div className="max-w-sm mx-auto space-y-4">
                      <div className="text-4xl mb-2">📊</div>
                      <p className="text-sm text-muted-foreground mb-4">
                        Sample dataset: Employee Hiring Data (10,000 records)
                      </p>
                      <Button onClick={runAnalysis} disabled={isAnalyzing} className="w-full">
                        {isAnalyzing ? "Analyzing..." : "Run Bias Analysis"}
                      </Button>
                    </div>
                  </div>

                  {biasScore > 0 && (
                    <div className="space-y-4 animate-in fade-in duration-500">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Overall Fairness Score</span>
                        <span className="text-2xl font-bold text-primary">{biasScore}%</span>
                      </div>
                      <Progress value={biasScore} className="h-3" />

                      <div className="grid md:grid-cols-3 gap-4 mt-6">
                        <Card className="p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                            <span className="font-medium text-sm">Gender</span>
                          </div>
                          <div className="text-2xl font-bold">92%</div>
                          <p className="text-xs text-muted-foreground">Fair distribution</p>
                        </Card>
                        <Card className="p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertCircle className="h-5 w-5 text-yellow-500" />
                            <span className="font-medium text-sm">Age</span>
                          </div>
                          <div className="text-2xl font-bold">78%</div>
                          <p className="text-xs text-muted-foreground">Needs attention</p>
                        </Card>
                        <Card className="p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                            <span className="font-medium text-sm">Ethnicity</span>
                          </div>
                          <div className="text-2xl font-bold">91%</div>
                          <p className="text-xs text-muted-foreground">Fair distribution</p>
                        </Card>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="fairness" className="space-y-6">
              <Card className="p-8">
                <h3 className="text-2xl font-semibold mb-6">Fairness Metrics Dashboard</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Demographic Parity</span>
                      <Badge variant="secondary">0.89</Badge>
                    </div>
                    <Progress value={89} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Equal Opportunity</span>
                      <Badge variant="secondary">0.92</Badge>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Predictive Parity</span>
                      <Badge variant="secondary">0.85</Badge>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                  <div className="mt-6 p-4 bg-accent/10 rounded-lg">
                    <div className="flex items-start gap-3">
                      <TrendingUp className="h-5 w-5 text-accent mt-0.5" />
                      <div>
                        <p className="font-medium mb-1">Recommendation</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Your model shows strong fairness across most metrics. Consider reviewing the Predictive Parity
                          score to ensure equal accuracy across groups.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="explainability" className="space-y-6">
              <Card className="p-8">
                <h3 className="text-2xl font-semibold mb-6">Model Explainability</h3>
                <div className="space-y-4">
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">Feature Importance</span>
                      <Badge>SHAP Values</Badge>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Experience Years</span>
                          <span className="font-mono">0.34</span>
                        </div>
                        <Progress value={68} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Education Level</span>
                          <span className="font-mono">0.28</span>
                        </div>
                        <Progress value={56} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Skills Match</span>
                          <span className="font-mono">0.22</span>
                        </div>
                        <Progress value={44} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Interview Score</span>
                          <span className="font-mono">0.16</span>
                        </div>
                        <Progress value={32} className="h-2" />
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <p className="text-sm leading-relaxed">
                      <strong>Plain English Explanation:</strong> This hiring decision was primarily based on the
                      candidate's 8 years of experience (34% influence) and master's degree in computer science (28%
                      influence). The model does not consider protected attributes like age, gender, or ethnicity.
                    </p>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
