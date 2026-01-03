"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Users,
  Database,
  FileText,
  Download,
  RefreshCw,
} from "lucide-react"
import { SAMPLE_DATASETS, getBiasLevel } from "@/lib/datasets"

export function Dashboard() {
  const [selectedDataset, setSelectedDataset] = useState(SAMPLE_DATASETS[0])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    setTimeout(() => setIsAnalyzing(false), 2000)
  }

  // Calculate overall statistics
  const avgFairness = Math.round(
    SAMPLE_DATASETS.reduce((acc, ds) => acc + ds.biasCharacteristics.overall, 0) / SAMPLE_DATASETS.length,
  )
  const datasetsAnalyzed = SAMPLE_DATASETS.length
  const criticalIssues = SAMPLE_DATASETS.filter((ds) => ds.biasCharacteristics.overall < 70).length
  const totalRecords = SAMPLE_DATASETS.reduce((acc, ds) => acc + ds.recordCount, 0)

  return (
    <section id="dashboard" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Ethical AI <span className="text-primary">Dashboard</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Monitor fairness metrics, detect bias, and track ethical compliance across all your datasets
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Average Fairness</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold">{avgFairness}%</div>
              <p className="text-xs text-muted-foreground mt-1">Across all datasets</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Datasets Analyzed</CardTitle>
              <Database className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold">{datasetsAnalyzed}</div>
              <p className="text-xs text-muted-foreground mt-1">Active monitoring</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Critical Issues</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold">{criticalIssues}</div>
              <p className="text-xs text-muted-foreground mt-1">Require attention</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Records</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold">{(totalRecords / 1000).toFixed(1)}K</div>
              <p className="text-xs text-muted-foreground mt-1">Data points analyzed</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto">
            <TabsTrigger value="overview" className="text-xs sm:text-sm">
              Overview
            </TabsTrigger>
            <TabsTrigger value="datasets" className="text-xs sm:text-sm">
              Datasets
            </TabsTrigger>
            <TabsTrigger value="metrics" className="text-xs sm:text-sm">
              Metrics
            </TabsTrigger>
            <TabsTrigger value="reports" className="text-xs sm:text-sm">
              Reports
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest bias detection analyses</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {SAMPLE_DATASETS.slice(0, 4).map((dataset) => {
                    const biasInfo = getBiasLevel(dataset.biasCharacteristics.overall)
                    return (
                      <div key={dataset.id} className="flex items-center justify-between py-2 border-b last:border-0">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{dataset.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {dataset.recordCount.toLocaleString()} records
                          </p>
                        </div>
                        <Badge variant={dataset.biasCharacteristics.overall >= 75 ? "default" : "destructive"}>
                          {dataset.biasCharacteristics.overall}%
                        </Badge>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Bias Distribution</CardTitle>
                  <CardDescription>Fairness scores across categories</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {["Gender", "Age", "Ethnicity", "Education"].map((category, idx) => {
                    const avgScore = Math.round(
                      SAMPLE_DATASETS.reduce(
                        (acc, ds) =>
                          acc + ds.biasCharacteristics[category.toLowerCase() as keyof typeof ds.biasCharacteristics],
                        0,
                      ) / SAMPLE_DATASETS.length,
                    )
                    return (
                      <div key={category} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{category}</span>
                          <span className="text-muted-foreground">{avgScore}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${
                              avgScore >= 80 ? "bg-green-500" : avgScore >= 70 ? "bg-blue-500" : "bg-yellow-500"
                            }`}
                            style={{ width: `${avgScore}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Datasets Tab */}
          <TabsContent value="datasets" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SAMPLE_DATASETS.map((dataset) => {
                const biasInfo = getBiasLevel(dataset.biasCharacteristics.overall)
                return (
                  <Card
                    key={dataset.id}
                    className="hover:shadow-lg transition-all cursor-pointer"
                    onClick={() => setSelectedDataset(dataset)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-base">{dataset.name}</CardTitle>
                        <Badge variant={dataset.biasCharacteristics.overall >= 75 ? "default" : "destructive"}>
                          {dataset.biasCharacteristics.overall}%
                        </Badge>
                      </div>
                      <CardDescription className="text-xs line-clamp-2">{dataset.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {dataset.domainTags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          {dataset.recordCount.toLocaleString()}
                        </span>
                        <span className={biasInfo.color}>{biasInfo.level}</span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* Metrics Tab */}
          <TabsContent value="metrics" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Detailed Fairness Metrics</CardTitle>
                <CardDescription>Comprehensive analysis for {selectedDataset.name}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-sm">Bias Characteristics</h4>
                    {Object.entries(selectedDataset.biasCharacteristics).map(([key, value]) => (
                      <div key={key} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</span>
                          <span className="font-medium">{value}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${
                              value >= 85 ? "bg-green-500" : value >= 75 ? "bg-blue-500" : "bg-yellow-500"
                            }`}
                            style={{ width: `${value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-sm">Fairness Metrics</h4>
                    {Object.entries(selectedDataset.fairnessMetrics).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between py-2 border-b last:border-0">
                        <span className="text-sm capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</span>
                        <Badge variant={value >= 0.8 ? "default" : "secondary"}>{value.toFixed(2)}</Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button onClick={handleAnalyze} disabled={isAnalyzing} className="flex-1 sm:flex-none">
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <BarChart3 className="mr-2 h-4 w-4" />
                        Re-analyze
                      </>
                    )}
                  </Button>
                  <Button variant="outline" className="flex-1 sm:flex-none bg-transparent">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Automated Reports</CardTitle>
                <CardDescription>Generate comprehensive fairness reports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border-2">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        Bias Audit Report
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        Comprehensive bias analysis across all protected attributes
                      </p>
                      <Button className="w-full">Generate Report</Button>
                    </CardContent>
                  </Card>

                  <Card className="border-2">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-blue-500" />
                        Fairness Dashboard
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">Interactive metrics and visualizations</p>
                      <Button className="w-full">View Dashboard</Button>
                    </CardContent>
                  </Card>

                  <Card className="border-2">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-yellow-500" />
                        Risk Assessment
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">Identify high-risk areas requiring attention</p>
                      <Button className="w-full">Assess Risk</Button>
                    </CardContent>
                  </Card>

                  <Card className="border-2">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Users className="h-5 w-5 text-purple-500" />
                        Compliance Report
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">Regulatory compliance and audit trails</p>
                      <Button className="w-full">Check Compliance</Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
