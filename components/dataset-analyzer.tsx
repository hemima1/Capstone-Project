"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle, CheckCircle2, AlertTriangle, Database, TrendingUp, BarChart3 } from "lucide-react"
import { SAMPLE_DATASETS, getDatasetById, getBiasLevel, type Dataset } from "@/lib/datasets"

export function DatasetAnalyzer() {
  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [animatedScores, setAnimatedScores] = useState({
    overall: 0,
    gender: 0,
    age: 0,
    ethnicity: 0,
    education: 0,
  })

  const handleDatasetSelect = (datasetId: string) => {
    const dataset = getDatasetById(datasetId)
    setSelectedDataset(dataset || null)
    setAnalysisComplete(false)
    setAnimatedScores({
      overall: 0,
      gender: 0,
      age: 0,
      ethnicity: 0,
      education: 0,
    })
  }

  const runAnalysis = () => {
    if (!selectedDataset) return

    setIsAnalyzing(true)
    setAnalysisComplete(false)

    // Animate scores progressively
    const targetScores = selectedDataset.biasCharacteristics
    const duration = 2000
    const steps = 40
    const interval = duration / steps

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedScores({
        overall: Math.floor(targetScores.overall * progress),
        gender: Math.floor(targetScores.gender * progress),
        age: Math.floor(targetScores.age * progress),
        ethnicity: Math.floor(targetScores.ethnicity * progress),
        education: Math.floor(targetScores.education * progress),
      })

      if (currentStep >= steps) {
        clearInterval(timer)
        setAnimatedScores(targetScores)
        setIsAnalyzing(false)
        setAnalysisComplete(true)
      }
    }, interval)
  }

  const getScoreIcon = (score: number) => {
    if (score >= 85) return <CheckCircle2 className="h-5 w-5 text-green-500" />
    if (score >= 70) return <AlertCircle className="h-5 w-5 text-yellow-500" />
    return <AlertTriangle className="h-5 w-5 text-red-500" />
  }

  return (
    <section id="analyzer" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Interactive Dataset Analyzer
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Analyze real-world datasets for bias and fairness metrics across multiple dimensions
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-6 md:p-8 mb-8">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Select Dataset</label>
                  <Select onValueChange={handleDatasetSelect}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Choose a dataset to analyze..." />
                    </SelectTrigger>
                    <SelectContent>
                      {SAMPLE_DATASETS.map((dataset) => (
                        <SelectItem key={dataset.id} value={dataset.id}>
                          <div className="flex items-center gap-2">
                            <Database className="h-4 w-4" />
                            {dataset.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button
                    onClick={runAnalysis}
                    disabled={!selectedDataset || isAnalyzing}
                    className="w-full sm:w-auto"
                    size="lg"
                  >
                    {isAnalyzing ? "Analyzing..." : "Run Bias Analysis"}
                  </Button>
                </div>
              </div>

              {selectedDataset && (
                <div className="p-4 bg-accent/20 rounded-lg border border-border animate-in fade-in slide-in-from-top-4 duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{selectedDataset.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{selectedDataset.description}</p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {selectedDataset.recordCount.toLocaleString()} records
                        </Badge>
                        {selectedDataset.domainTags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs text-muted-foreground mb-2 font-medium">Attributes:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedDataset.attributes.map((attr) => (
                        <Badge key={attr} variant="secondary" className="text-xs">
                          {attr}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {analysisComplete && selectedDataset && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Tabs defaultValue="bias" className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
                  <TabsTrigger value="bias">Bias Detection</TabsTrigger>
                  <TabsTrigger value="fairness">Fairness Metrics</TabsTrigger>
                  <TabsTrigger value="distribution">Distribution</TabsTrigger>
                  <TabsTrigger value="recommendations">Insights</TabsTrigger>
                </TabsList>

                <TabsContent value="bias" className="space-y-6 mt-6">
                  <Card className="p-6 md:p-8">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h3 className="text-2xl font-bold mb-2">Overall Fairness Score</h3>
                        <p className="text-sm text-muted-foreground">
                          Aggregated fairness across all protected attributes
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-5xl font-bold bg-gradient-to-br from-primary to-primary/60 bg-clip-text text-transparent">
                          {animatedScores.overall}%
                        </div>
                        <Badge className="mt-2" variant={animatedScores.overall >= 75 ? "default" : "destructive"}>
                          {getBiasLevel(animatedScores.overall).level}
                        </Badge>
                      </div>
                    </div>

                    <Progress value={animatedScores.overall} className="h-4 mb-8" />

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <Card className="p-5 border-2 hover:border-primary/50 transition-all">
                        <div className="flex items-center justify-between mb-3">
                          {getScoreIcon(animatedScores.gender)}
                          <span className="font-semibold text-sm">Gender</span>
                        </div>
                        <div className="text-3xl font-bold mb-2">{animatedScores.gender}%</div>
                        <Progress value={animatedScores.gender} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-2">
                          {getBiasLevel(animatedScores.gender).level}
                        </p>
                      </Card>

                      <Card className="p-5 border-2 hover:border-primary/50 transition-all">
                        <div className="flex items-center justify-between mb-3">
                          {getScoreIcon(animatedScores.age)}
                          <span className="font-semibold text-sm">Age</span>
                        </div>
                        <div className="text-3xl font-bold mb-2">{animatedScores.age}%</div>
                        <Progress value={animatedScores.age} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-2">{getBiasLevel(animatedScores.age).level}</p>
                      </Card>

                      <Card className="p-5 border-2 hover:border-primary/50 transition-all">
                        <div className="flex items-center justify-between mb-3">
                          {getScoreIcon(animatedScores.ethnicity)}
                          <span className="font-semibold text-sm">Ethnicity</span>
                        </div>
                        <div className="text-3xl font-bold mb-2">{animatedScores.ethnicity}%</div>
                        <Progress value={animatedScores.ethnicity} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-2">
                          {getBiasLevel(animatedScores.ethnicity).level}
                        </p>
                      </Card>

                      <Card className="p-5 border-2 hover:border-primary/50 transition-all">
                        <div className="flex items-center justify-between mb-3">
                          {getScoreIcon(animatedScores.education)}
                          <span className="font-semibold text-sm">Education</span>
                        </div>
                        <div className="text-3xl font-bold mb-2">{animatedScores.education}%</div>
                        <Progress value={animatedScores.education} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-2">
                          {getBiasLevel(animatedScores.education).level}
                        </p>
                      </Card>
                    </div>
                  </Card>
                </TabsContent>

                <TabsContent value="fairness" className="space-y-6 mt-6">
                  <Card className="p-6 md:p-8">
                    <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                      <BarChart3 className="h-6 w-6" />
                      Fairness Metrics Dashboard
                    </h3>
                    <div className="space-y-6">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <span className="text-sm font-semibold">Demographic Parity</span>
                            <p className="text-xs text-muted-foreground mt-1">
                              Measures equal selection rates across groups
                            </p>
                          </div>
                          <Badge variant="secondary" className="text-lg px-3 py-1">
                            {selectedDataset.fairnessMetrics.demographicParity.toFixed(2)}
                          </Badge>
                        </div>
                        <Progress value={selectedDataset.fairnessMetrics.demographicParity * 100} className="h-3" />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <span className="text-sm font-semibold">Equal Opportunity</span>
                            <p className="text-xs text-muted-foreground mt-1">
                              Equal true positive rates across groups
                            </p>
                          </div>
                          <Badge variant="secondary" className="text-lg px-3 py-1">
                            {selectedDataset.fairnessMetrics.equalOpportunity.toFixed(2)}
                          </Badge>
                        </div>
                        <Progress value={selectedDataset.fairnessMetrics.equalOpportunity * 100} className="h-3" />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <span className="text-sm font-semibold">Predictive Parity</span>
                            <p className="text-xs text-muted-foreground mt-1">
                              Equal precision across different groups
                            </p>
                          </div>
                          <Badge variant="secondary" className="text-lg px-3 py-1">
                            {selectedDataset.fairnessMetrics.predictiveParity.toFixed(2)}
                          </Badge>
                        </div>
                        <Progress value={selectedDataset.fairnessMetrics.predictiveParity * 100} className="h-3" />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <span className="text-sm font-semibold">Equalized Odds</span>
                            <p className="text-xs text-muted-foreground mt-1">Equal TPR and FPR across groups</p>
                          </div>
                          <Badge variant="secondary" className="text-lg px-3 py-1">
                            {selectedDataset.fairnessMetrics.equalizedOdds.toFixed(2)}
                          </Badge>
                        </div>
                        <Progress value={selectedDataset.fairnessMetrics.equalizedOdds * 100} className="h-3" />
                      </div>
                    </div>
                  </Card>
                </TabsContent>

                <TabsContent value="distribution" className="space-y-6 mt-6">
                  <Card className="p-6 md:p-8">
                    <h3 className="text-2xl font-semibold mb-6">Attribute Distribution Analysis</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      {selectedDataset.attributes.slice(0, 6).map((attr, index) => {
                        const value = 60 + Math.random() * 35
                        return (
                          <div key={attr} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">{attr}</span>
                              <span className="text-sm text-muted-foreground">{value.toFixed(1)}%</span>
                            </div>
                            <Progress value={value} className="h-2" />
                            <p className="text-xs text-muted-foreground">Representation in dataset</p>
                          </div>
                        )
                      })}
                    </div>
                  </Card>
                </TabsContent>

                <TabsContent value="recommendations" className="space-y-6 mt-6">
                  <Card className="p-6 md:p-8">
                    <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                      <TrendingUp className="h-6 w-6" />
                      AI-Powered Insights & Recommendations
                    </h3>
                    <div className="space-y-4">
                      {animatedScores.overall >= 85 && (
                        <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                            <div>
                              <p className="font-semibold mb-1 text-green-700 dark:text-green-400">
                                Excellent Fairness
                              </p>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                This dataset demonstrates strong fairness across all protected attributes. Continue
                                monitoring to maintain these standards.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {animatedScores.age < 70 && (
                        <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                          <div className="flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5 shrink-0" />
                            <div>
                              <p className="font-semibold mb-1 text-yellow-700 dark:text-yellow-400">
                                Age Bias Detected
                              </p>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                The model shows potential age discrimination. Consider re-sampling techniques or
                                adjusting feature weights to improve fairness for different age groups.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {animatedScores.ethnicity < 70 && (
                        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                          <div className="flex items-start gap-3">
                            <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                            <div>
                              <p className="font-semibold mb-1 text-red-700 dark:text-red-400">
                                Critical: Ethnicity Bias
                              </p>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                Significant disparate impact detected across ethnic groups. This requires immediate
                                attention. Recommend bias mitigation techniques and fairness-aware training.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                        <div className="flex items-start gap-3">
                          <TrendingUp className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                          <div>
                            <p className="font-semibold mb-1">Next Steps</p>
                            <ul className="text-sm text-muted-foreground space-y-1.5 leading-relaxed">
                              <li className="flex items-start gap-2">
                                <span className="text-primary mt-0.5">•</span>
                                <span>Apply fairness constraints during model training</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-primary mt-0.5">•</span>
                                <span>Implement post-processing bias mitigation techniques</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-primary mt-0.5">•</span>
                                <span>Conduct regular fairness audits with diverse stakeholders</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-primary mt-0.5">•</span>
                                <span>Document findings and share with ethics review board</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
