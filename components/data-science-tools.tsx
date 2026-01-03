"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Calculator, Code, BarChart, Sparkles } from "lucide-react"

export function DataScienceTools() {
  const [disparateImpact, setDisparateImpact] = useState({ protected: 60, unprotected: 80 })
  const [diResult, setDiResult] = useState<number | null>(null)

  const [statisticalParity, setStatisticalParity] = useState({ groupA: 70, groupB: 65 })
  const [spResult, setSpResult] = useState<number | null>(null)

  const [threshold, setThreshold] = useState([0.5])

  const calculateDisparateImpact = () => {
    const result = (disparateImpact.protected / disparateImpact.unprotected) * 100
    setDiResult(result)
  }

  const calculateStatisticalParity = () => {
    const result = Math.abs(statisticalParity.groupA - statisticalParity.groupB)
    setSpResult(result)
  }

  return (
    <section id="tools" className="py-20 md:py-32 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Data Science Fairness Tools
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Interactive calculators and tools for measuring fairness and bias in your models
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="disparate-impact" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              <TabsTrigger value="disparate-impact" className="flex items-center gap-2">
                <Calculator className="h-4 w-4" />
                <span className="hidden sm:inline">Disparate Impact</span>
                <span className="sm:hidden">DI</span>
              </TabsTrigger>
              <TabsTrigger value="statistical-parity" className="flex items-center gap-2">
                <BarChart className="h-4 w-4" />
                <span className="hidden sm:inline">Statistical Parity</span>
                <span className="sm:hidden">SP</span>
              </TabsTrigger>
              <TabsTrigger value="threshold" className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                <span className="hidden sm:inline">Threshold Optimizer</span>
                <span className="sm:hidden">Threshold</span>
              </TabsTrigger>
              <TabsTrigger value="code" className="flex items-center gap-2">
                <Code className="h-4 w-4" />
                <span className="hidden sm:inline">Code Examples</span>
                <span className="sm:hidden">Code</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="disparate-impact">
              <Card className="p-6 md:p-8">
                <h3 className="text-2xl font-semibold mb-4">Disparate Impact Calculator</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Measures whether selection rates differ substantially between protected and unprotected groups.
                  <br />
                  <strong>80% Rule:</strong> DI ratio should be at least 80% (0.8) to avoid adverse impact.
                </p>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="protected">Protected Group Selection Rate (%)</Label>
                      <Input
                        id="protected"
                        type="number"
                        value={disparateImpact.protected}
                        onChange={(e) => setDisparateImpact({ ...disparateImpact, protected: Number(e.target.value) })}
                        min={0}
                        max={100}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="unprotected">Unprotected Group Selection Rate (%)</Label>
                      <Input
                        id="unprotected"
                        type="number"
                        value={disparateImpact.unprotected}
                        onChange={(e) =>
                          setDisparateImpact({ ...disparateImpact, unprotected: Number(e.target.value) })
                        }
                        min={0}
                        max={100}
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-center">
                    <Button onClick={calculateDisparateImpact} size="lg" className="w-full mb-4">
                      Calculate Disparate Impact
                    </Button>

                    {diResult !== null && (
                      <div className="p-6 bg-accent/20 rounded-lg border-2 border-accent animate-in fade-in slide-in-from-bottom-4">
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground mb-2">Disparate Impact Ratio</p>
                          <div className="text-4xl font-bold mb-3">{diResult.toFixed(1)}%</div>
                          <Badge variant={diResult >= 80 ? "default" : "destructive"} className="text-sm px-4 py-1">
                            {diResult >= 80 ? "✓ Passes 80% Rule" : "✗ Fails 80% Rule"}
                          </Badge>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm leading-relaxed">
                    <strong>Formula:</strong> DI Ratio = (Protected Group Selection Rate) / (Unprotected Group Selection
                    Rate)
                    <br />
                    <strong>Example:</strong> If 60% of protected group and 80% of unprotected group are selected, DI =
                    60/80 = 75% (fails the 80% rule)
                  </p>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="statistical-parity">
              <Card className="p-6 md:p-8">
                <h3 className="text-2xl font-semibold mb-4">Statistical Parity Difference</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Measures the absolute difference in positive outcome rates between two groups.
                  <br />
                  <strong>Target:</strong> Closer to 0% indicates better fairness (typically {"<"}10% is acceptable).
                </p>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="groupA">Group A Positive Rate (%)</Label>
                      <Input
                        id="groupA"
                        type="number"
                        value={statisticalParity.groupA}
                        onChange={(e) => setStatisticalParity({ ...statisticalParity, groupA: Number(e.target.value) })}
                        min={0}
                        max={100}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="groupB">Group B Positive Rate (%)</Label>
                      <Input
                        id="groupB"
                        type="number"
                        value={statisticalParity.groupB}
                        onChange={(e) => setStatisticalParity({ ...statisticalParity, groupB: Number(e.target.value) })}
                        min={0}
                        max={100}
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-center">
                    <Button onClick={calculateStatisticalParity} size="lg" className="w-full mb-4">
                      Calculate Statistical Parity
                    </Button>

                    {spResult !== null && (
                      <div className="p-6 bg-accent/20 rounded-lg border-2 border-accent animate-in fade-in slide-in-from-bottom-4">
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground mb-2">Parity Difference</p>
                          <div className="text-4xl font-bold mb-3">{spResult.toFixed(1)}%</div>
                          <Badge variant={spResult <= 10 ? "default" : "destructive"} className="text-sm px-4 py-1">
                            {spResult <= 10 ? "✓ Acceptable Fairness" : "✗ Significant Disparity"}
                          </Badge>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm leading-relaxed">
                    <strong>Formula:</strong> SP Difference = |Group A Rate - Group B Rate|
                    <br />
                    <strong>Example:</strong> If Group A has 70% positive rate and Group B has 65%, SP Difference = |70
                    - 65| = 5% (acceptable)
                  </p>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="threshold">
              <Card className="p-6 md:p-8">
                <h3 className="text-2xl font-semibold mb-4">Prediction Threshold Optimizer</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Adjust the classification threshold to balance fairness and accuracy. Moving the threshold affects how
                  your model makes predictions.
                </p>

                <div className="space-y-8">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Label>Classification Threshold</Label>
                      <Badge variant="secondary" className="text-lg px-3 py-1">
                        {threshold[0].toFixed(2)}
                      </Badge>
                    </div>
                    <Slider
                      value={threshold}
                      onValueChange={setThreshold}
                      min={0}
                      max={1}
                      step={0.01}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>0.0 (More Positive)</span>
                      <span>1.0 (More Negative)</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <Card className="p-5 border-2">
                      <h4 className="font-semibold mb-4">Predicted Outcomes</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">True Positives</span>
                          <Badge>{Math.round((1 - threshold[0]) * 85)}</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">False Positives</span>
                          <Badge variant="destructive">{Math.round((1 - threshold[0]) * 20)}</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">True Negatives</span>
                          <Badge>{Math.round(threshold[0] * 90)}</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">False Negatives</span>
                          <Badge variant="destructive">{Math.round(threshold[0] * 15)}</Badge>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-5 border-2">
                      <h4 className="font-semibold mb-4">Fairness Impact</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Demographic Parity</span>
                          <Badge variant="secondary">{(0.8 + threshold[0] * 0.15).toFixed(2)}</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Equal Opportunity</span>
                          <Badge variant="secondary">{(0.75 + threshold[0] * 0.2).toFixed(2)}</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Overall Accuracy</span>
                          <Badge>{(85 - Math.abs(threshold[0] - 0.5) * 20).toFixed(1)}%</Badge>
                        </div>
                      </div>
                    </Card>
                  </div>

                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <p className="text-sm leading-relaxed">
                      <strong>Current Setting ({threshold[0].toFixed(2)}):</strong>{" "}
                      {threshold[0] < 0.4
                        ? "Low threshold increases positive predictions but may reduce precision. Monitor for potential bias."
                        : threshold[0] > 0.6
                          ? "High threshold reduces false positives but may miss qualified candidates. Ensure fairness across groups."
                          : "Balanced threshold provides good trade-off between precision and recall. Standard setting for many applications."}
                    </p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="code">
              <Card className="p-6 md:p-8">
                <h3 className="text-2xl font-semibold mb-4">Python Code Examples</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Ready-to-use code snippets for implementing fairness metrics in your projects
                </p>

                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">Disparate Impact with Fairlearn</h4>
                      <Badge variant="secondary">Python</Badge>
                    </div>
                    <div className="bg-muted p-4 rounded-lg font-mono text-sm overflow-x-auto">
                      <pre className="text-xs md:text-sm">
                        {`from fairlearn.metrics import demographic_parity_ratio
from sklearn.metrics import accuracy_score

# Calculate disparate impact
di_ratio = demographic_parity_ratio(
    y_true, y_pred, 
    sensitive_features=sensitive_attr
)

print(f"Disparate Impact: {di_ratio:.2%}")
print(f"Passes 80% Rule: {di_ratio >= 0.8}")`}
                      </pre>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">Statistical Parity Difference</h4>
                      <Badge variant="secondary">Python</Badge>
                    </div>
                    <div className="bg-muted p-4 rounded-lg font-mono text-sm overflow-x-auto">
                      <pre className="text-xs md:text-sm">
                        {`from fairlearn.metrics import demographic_parity_difference

# Calculate statistical parity
sp_diff = demographic_parity_difference(
    y_true, y_pred,
    sensitive_features=sensitive_attr
)

print(f"Statistical Parity Difference: {sp_diff:.3f}")
print(f"Acceptable: {abs(sp_diff) <= 0.1}")`}
                      </pre>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">Bias Mitigation with Preprocessing</h4>
                      <Badge variant="secondary">Python</Badge>
                    </div>
                    <div className="bg-muted p-4 rounded-lg font-mono text-sm overflow-x-auto">
                      <pre className="text-xs md:text-sm">
                        {`from aif360.algorithms.preprocessing import Reweighing
from aif360.datasets import BinaryLabelDataset

# Apply reweighing to mitigate bias
reweigher = Reweighing(
    unprivileged_groups=[{'gender': 0}],
    privileged_groups=[{'gender': 1}]
)

dataset_transformed = reweigher.fit_transform(dataset)
print("Bias mitigation applied successfully")`}
                      </pre>
                    </div>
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
