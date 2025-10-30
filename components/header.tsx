"use client"

export default function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="fixed top-0 w-full px-[5%] py-6 bg-aether-black/90 backdrop-blur-md z-1000 border-b border-ion-silver/10">
      <nav className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-2xl font-bold bg-gradient-to-r from-lumen-gold to-pulse-violet bg-clip-text text-transparent">
          ⚡ WARPLETSTRATEGY
        </div>
        <ul className="hidden md:flex gap-8 list-none">
          <li>
            <button
              onClick={() => scrollToSection("mechanism")}
              className="text-ion-silver hover:text-lumen-gold transition-colors font-medium"
            >
              Mechanism
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("strategy")}
              className="text-ion-silver hover:text-lumen-gold transition-colors font-medium"
            >
              Strategy
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("lore")}
              className="text-ion-silver hover:text-lumen-gold transition-colors font-medium"
            >
              Lore
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("visual")}
              className="text-ion-silver hover:text-lumen-gold transition-colors font-medium"
            >
              Visual
            </button>
          </li>
        </ul>
      </nav>
    </header>
  )
}
