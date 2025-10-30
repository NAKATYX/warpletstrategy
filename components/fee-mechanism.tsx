export default function FeeMechanism() {
  return (
    <section id="mechanism" className="py-24 px-[5%] max-w-7xl mx-auto">
      <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-lumen-gold to-pulse-violet bg-clip-text text-transparent">
        The Fee Mechanism
      </h2>
      <p className="text-center text-xl max-w-3xl mx-auto mb-12">
        Every trade of <span className="text-lumen-gold font-semibold">$WRPSTR</span> fuels an autonomous strategy
        machine that accumulates, trades, and burns.
      </p>

      <div className="bg-gradient-to-br from-pulse-violet/10 to-glacial-blue/5 p-12 rounded-3xl border border-ion-silver/20 mt-12 text-center">
        <h3 className="text-2xl text-glacial-blue font-semibold mb-8">Fee Structure</h3>
        <div className="bg-aether-black/70 px-12 py-8 rounded-2xl border-2 border-pulse-violet inline-block mb-8">
          <span className="block text-5xl font-bold text-lumen-gold mb-2">40%</span>
          <p className="text-ion-silver text-lg">
            Trading Fee on Every $WRPSTR Transaction will be used to buy The Warplet Floor on Opensea
          </p>
        </div>

        <div className="bg-aether-black/80 p-8 rounded-2xl border border-pulse-violet max-w-2xl mx-auto mb-8">
          <div className="font-mono text-lg text-ion-silver leading-loose">
            <div>
              <span className="text-lumen-gold font-semibold">Protocol Treasury</span> = 40% - 2% rake
            </div>
            <div>
              <span className="text-pulse-violet font-semibold">Net Accumulation</span> ={" "}
              <span className="text-glacial-blue font-semibold">38% per trade</span>
            </div>
          </div>
        </div>

        <p className="max-w-2xl mx-auto text-lg">
          This 38% flows into the protocol treasury, building ETH reserves that power the autonomous trading strategy.
        </p>
      </div>
    </section>
  )
}
