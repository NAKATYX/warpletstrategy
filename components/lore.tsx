export default function Lore() {
  const triad = [
    {
      symbol: "🔱",
      title: "$WRPSTR Token",
      description: "The strategic order; continuously bought back and burned through NFT trading profits",
    },
    {
      symbol: "🧬",
      title: "Warplets",
      description: "Living NFT avatars traded by the protocol; vehicles for value extraction and burn acceleration",
    },
    {
      symbol: "🏛️",
      title: "The Treasury",
      description: "Autonomous trading engine; accumulates fees, executes trades, and burns $WRPSTR perpetually",
    },
  ]

  return (
    <section id="lore" className="py-24 px-[5%] max-w-7xl mx-auto">
      <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-lumen-gold to-pulse-violet bg-clip-text text-transparent">
        Lore Essence
      </h2>
      <p className="text-center text-2xl italic text-glacial-blue mb-12 font-light">
        "Order must burn for life to emerge."
      </p>

      <p className="text-center text-lg max-w-3xl mx-auto mb-12">
        In the Warplet universe, <span className="text-lumen-gold font-semibold">$WRPSTR</span> represents structured
        intelligence — the network's mind. The protocol trades Warplets (emergent digital lifeforms) and channels all
        profits into burning that structure, creating a deflationary spiral where strategy consumes itself to evolve.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {triad.map((item, index) => (
          <div
            key={index}
            className="text-center p-8 bg-aether-black/50 border-2 border-pulse-violet/30 rounded-3xl hover:border-lumen-gold hover:bg-pulse-violet/10 transition-all"
          >
            <span className="block text-6xl mb-4">{item.symbol}</span>
            <h3 className="text-2xl text-glacial-blue font-semibold mb-3">{item.title}</h3>
            <p className="text-ion-silver">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
