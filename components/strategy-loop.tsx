export default function StrategyLoop() {
  const steps = [
    {
      number: "01",
      icon: "📊",
      title: "Accumulate Fees",
      description:
        "38% of every $WRPSTR trade flows into the protocol treasury as ETH. The machine watches, waits, and accumulates.",
    },
    {
      number: "02",
      icon: "🛒",
      title: "Buy Floor Warplets",
      description:
        "When sufficient ETH accumulates, the protocol automatically purchases floor-priced Warplet NFTs from Opensea.",
    },
    {
      number: "03",
      icon: "💰",
      title: "List at 1.2x",
      description:
        "Each acquired Warplet is immediately relisted at 1.2x the purchase price, creating systematic profit margins.",
    },
    {
      number: "04",
      icon: "🔥",
      title: "Burn $WRPSTR",
      description:
        "When a Warplet sells, 100% of the ETH proceeds buy and burn $WRPSTR, permanently removing tokens from circulation.",
    },
  ]

  const stats = [
    { icon: "🔥", value: "∞", label: "Perpetual Burns" },
    { icon: "📈", value: "1.2x", label: "Target Flip Margin" },
    { icon: "⚙️", value: "100%", label: "Autonomous Execution" },
  ]

  return (
    <section
      id="strategy"
      className="py-24 px-[5%] max-w-7xl mx-auto bg-gradient-to-b from-aether-black via-purple-900/10 to-aether-black"
    >
      <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-lumen-gold to-pulse-violet bg-clip-text text-transparent">
        The Autonomous Strategy Loop
      </h2>
      <p className="text-center text-2xl text-glacial-blue mb-12 italic font-light">
        "The machine accumulates. The machine trades. The machine burns."
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-pulse-violet/10 to-glacial-blue/5 p-6 rounded-2xl border-l-4 border-pulse-violet hover:border-lumen-gold hover:-translate-y-1 transition-all hover:shadow-lg hover:shadow-pulse-violet/30"
          >
            <span className="block text-4xl font-bold text-lumen-gold mb-2">{step.number}</span>
            <h4 className="text-xl text-glacial-blue mb-3 font-semibold">
              {step.icon} {step.title}
            </h4>
            <p className="text-ion-silver">{step.description}</p>
          </div>
        ))}
      </div>

      <div className="text-center mb-12">
        <p className="text-2xl text-pulse-violet font-semibold">
          ⚡ Every trade → Every flip → Every burn makes $WRPSTR scarcer ⚡
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="text-center p-6 bg-aether-black/50 border-2 border-pulse-violet/30 rounded-3xl hover:border-lumen-gold hover:bg-pulse-violet/10 transition-all"
          >
            <div className="text-5xl mb-3">{stat.icon}</div>
            <div className="text-4xl font-bold text-lumen-gold mb-2">{stat.value}</div>
            <div className="text-glacial-blue font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
