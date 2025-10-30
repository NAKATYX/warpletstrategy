"use client"

import { useEffect, useRef } from "react"

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: Particle[] = []
    const particleCount = 100

    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 1
        this.speedX = Math.random() * 1 - 0.5
        this.speedY = Math.random() * 1 - 0.5
        this.color = Math.random() > 0.5 ? "#7A2EFF" : "#5AD1FF"
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY

        if (this.x > canvas.width || this.x < 0) this.speedX *= -1
        if (this.y > canvas.height || this.y < 0) this.speedY *= -1
      }

      draw() {
        ctx.fillStyle = this.color
        ctx.globalAlpha = 0.5
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        particle.update()
        particle.draw()
      })

      ctx.globalAlpha = 0.2
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            ctx.strokeStyle = "#E4B93F"
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        })
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-aether-black to-purple-900/20 pt-20">
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-10" />
      <div className="text-center z-20 relative px-4">
        <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-pulse-violet to-lumen-gold bg-clip-text text-transparent animate-pulse">
          WARPLETSTRATEGY
        </h1>
        <p className="text-2xl md:text-3xl text-glacial-blue mb-4 font-light italic">"From Order, Life Evolves."</p>
        <p className="text-lg md:text-xl text-ion-silver mb-8 max-w-2xl mx-auto">
          An autonomous protocol that trades Warplet NFTs using{" "}
          <span className="text-lumen-gold font-semibold">$WRPSTR</span> trading fees, then burns the token with every
          profit.
        </p>
        <button
          onClick={() => scrollToSection("mechanism")}
          className="inline-block px-10 py-4 bg-gradient-to-r from-pulse-violet to-lumen-gold text-aether-black font-bold rounded-full hover:shadow-lg hover:shadow-pulse-violet/50 transition-all hover:-translate-y-1"
        >
          Explore the Machine
        </button>
      </div>
    </section>
  )
}
