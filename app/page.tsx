import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { EthicalPrinciples } from "@/components/ethical-principles"
import { Features } from "@/components/features"
import { SdgAlignment } from "@/components/sdg-alignment"
import { InteractiveDemo } from "@/components/interactive-demo"
import { Footer } from "@/components/footer"
import { DatasetAnalyzer } from "@/components/dataset-analyzer"
import { DataScienceTools } from "@/components/data-science-tools"
import { Dashboard } from "@/components/dashboard"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <EthicalPrinciples />
        <Features />
        <Dashboard />
        <DatasetAnalyzer />
        <DataScienceTools />
        <InteractiveDemo />
        <SdgAlignment />
      </main>
      <Footer />
    </div>
  )
}
