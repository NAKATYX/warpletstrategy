"use client"

export default function Footer() {
  const contractAddress = "0x94922afc006ec89d44140e3e1CBbE6f756714B07"

  const copyToClipboard = () => {
    navigator.clipboard.writeText(contractAddress)
  }

  return (
    <footer className="bg-aether-black/90 py-12 px-[5%] border-t border-ion-silver/10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 pb-12 border-b border-ion-silver/10">
          <p className="text-center text-sm text-ion-silver mb-3">Token Buy Contract</p>
          <div
            onClick={copyToClipboard}
            className="bg-aether-black/50 border border-pulse-violet/30 rounded-lg p-4 max-w-2xl mx-auto cursor-pointer hover:border-pulse-violet/60 transition-colors group"
          >
            <p className="font-mono text-glacial-blue text-sm break-all group-hover:text-lumen-gold transition-colors">
              {contractAddress}
            </p>
            <p className="text-xs text-ion-silver mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              Click to copy
            </p>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-pulse-violet to-lumen-gold bg-clip-text text-transparent">
            WarpletStrategy
          </h3>
          <p className="font-mono text-glacial-blue mb-6">
            The machine accumulates. The machine trades. The machine burns.
          </p>
          <div className="flex justify-center gap-6 mb-6">
            <a href="#" className="text-ion-silver hover:text-lumen-gold transition-colors text-2xl">
              𝕏
            </a>
            <a href="#" className="text-ion-silver hover:text-lumen-gold transition-colors text-2xl">
              🎯
            </a>
            <a href="#" className="text-ion-silver hover:text-lumen-gold transition-colors text-2xl">
              💬
            </a>
            <a href="#" className="text-ion-silver hover:text-lumen-gold transition-colors text-2xl">
              ⛓️
            </a>
          </div>
          <p className="font-mono text-sm opacity-70">BASE 001 • WRPSTR–GENESIS • From Order, Life Evolves</p>
        </div>
      </div>
    </footer>
  )
}
