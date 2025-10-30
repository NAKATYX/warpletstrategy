export default function VisualLanguage() {
  const motifs = [
    { icon: "🧬", title: "DNA Helix", description: "Strands of data forming living shapes" },
    { icon: "🔥", title: "Digital Flames", description: "Perpetual burn visualizations" },
    { icon: "💎", title: "Fractal Geometry", description: "Order fracturing into life" },
    { icon: "🌊", title: "Data Waves", description: "Treasury flow patterns" },
    { icon: "⚡", title: "Lightning Circuits", description: "Autonomous execution pathways" },
    { icon: "🎯", title: "Strategic Precision", description: "1.2x flip targeting system" },
  ]

  return (
    <section
      id="visual"
      className="py-24 px-[5%] max-w-7xl mx-auto bg-gradient-to-b from-aether-black via-purple-900/10 to-aether-black"
    >
      <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-lumen-gold to-pulse-violet bg-clip-text text-transparent">
        Visual Language
      </h2>
      <p className="text-center text-lg mb-12">
        <strong className="text-lumen-gold">"Biotech Futurism meets Digital Spirituality"</strong>
        <br />
        Strategy becomes art. Code becomes culture.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {motifs.map((motif, index) => (
          <div
            key={index}
            className="p-6 bg-pulse-violet/10 border border-lumen-gold/20 rounded-2xl text-center hover:border-lumen-gold transition-colors"
          >
            <div className="text-5xl mb-3">{motif.icon}</div>
            <h4 className="text-lg text-glacial-blue font-semibold mb-2">{motif.title}</h4>
            <p className="text-sm text-ion-silver">{motif.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
