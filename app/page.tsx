import Header from "@/components/header"
import Hero from "@/components/hero"
import FeeMechanism from "@/components/fee-mechanism"
import StrategyLoop from "@/components/strategy-loop"
import Lore from "@/components/lore"
import VisualLanguage from "@/components/visual-language"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="bg-aether-black text-ion-silver overflow-x-hidden">
      <Header />
      <Hero />
      <FeeMechanism />
      <StrategyLoop />
      <Lore />
      <VisualLanguage />
      <Footer />
    </main>
  )
}
