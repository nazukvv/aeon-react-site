import { useEffect, useRef } from 'react'
import '../styles/ParticleField.scss'

const PARTICLE_COUNT = 42
const MAX_DISTANCE = 130

export default function ParticleField() {
  const canvasRef = useRef(null)
  const pointer = useRef({ x: null, y: null })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let frameId
    let width = 0
    let height = 0
    let particles = []

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (prefersReduced) {
      return undefined
    }

    const resize = () => {
      const { innerWidth, innerHeight, devicePixelRatio } = window
      width = innerWidth
      height = innerHeight
      canvas.width = innerWidth * devicePixelRatio
      canvas.height = innerHeight * devicePixelRatio
      canvas.style.width = `${innerWidth}px`
      canvas.style.height = `${innerHeight}px`
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    }

    const createParticles = () => {
      particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.6 + 0.6
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = 'rgba(139, 92, 246, 0.3)'

      particles.forEach((particle, i) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x <= 0 || particle.x >= width) particle.vx *= -1
        if (particle.y <= 0 || particle.y >= height) particle.vy *= -1

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fill()

        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j]
          const dx = particle.x - other.x
          const dy = particle.y - other.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < MAX_DISTANCE) {
            const opacity = 1 - distance / MAX_DISTANCE
            ctx.strokeStyle = `rgba(99, 102, 241, ${opacity * 0.25})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(other.x, other.y)
            ctx.stroke()
          }
        }

        if (pointer.current.x !== null) {
          const dx = particle.x - pointer.current.x
          const dy = particle.y - pointer.current.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < 120) {
            particle.x += dx * 0.004
            particle.y += dy * 0.004
          }
        }
      })

      frameId = requestAnimationFrame(draw)
    }

    const handlePointerMove = (event) => {
      pointer.current = { x: event.clientX, y: event.clientY }
    }

    const handlePointerLeave = () => {
      pointer.current = { x: null, y: null }
    }

    resize()
    createParticles()
    draw()

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handlePointerMove)
    window.addEventListener('mouseleave', handlePointerLeave)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handlePointerMove)
      window.removeEventListener('mouseleave', handlePointerLeave)
      cancelAnimationFrame(frameId)
    }
  }, [])

  return <canvas className="particle-canvas" ref={canvasRef} />
}
