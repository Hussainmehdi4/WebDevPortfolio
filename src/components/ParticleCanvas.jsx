import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { siteConfig } from '../data/siteConfig'

gsap.registerPlugin(ScrollTrigger)

const SHAPE_WIDTH = 600
const SHAPE_HEIGHT = 300
const SHAPE_NAMES = ['hero', 'about', 'skills', 'projects', 'contact']

function sampleShape(draw, count) {
  const source = document.createElement('canvas')
  source.width = SHAPE_WIDTH
  source.height = SHAPE_HEIGHT
  const context = source.getContext('2d', { willReadFrequently: true })
  if (!context) return []

  draw(context)

  const { data } = context.getImageData(0, 0, SHAPE_WIDTH, SHAPE_HEIGHT)
  const points = []
  for (let y = 0; y < SHAPE_HEIGHT; y += 3) {
    for (let x = 0; x < SHAPE_WIDTH; x += 3) {
      if (data[(y * SHAPE_WIDTH + x) * 4 + 3] > 40) {
        points.push({ x: x / SHAPE_WIDTH, y: y / SHAPE_HEIGHT })
      }
    }
  }

  return Array.from({ length: count }, () => {
    const point = points[Math.floor(Math.random() * points.length)]
    return point || { x: 0.5, y: 0.5 }
  })
}

function createShapeDrawers() {
  return [
    (context) => {
      context.fillStyle = '#fff'
      context.font = '700 70px Arial, sans-serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      const name = siteConfig.name.toUpperCase()
      let fontSize = 70
      while (context.measureText(name).width > 570 && fontSize > 32) {
        fontSize -= 2
        context.font = `700 ${fontSize}px Arial, sans-serif`
      }
      context.fillText(name, SHAPE_WIDTH / 2, SHAPE_HEIGHT / 2)
    },
    (context) => {
      context.fillStyle = '#fff'
      context.beginPath()
      context.arc(300, 90, 48, 0, Math.PI * 2)
      context.fill()
      context.beginPath()
      context.moveTo(185, 280)
      context.bezierCurveTo(190, 190, 235, 160, 300, 160)
      context.bezierCurveTo(365, 160, 410, 190, 415, 280)
      context.closePath()
      context.fill()
    },
    (context) => {
      context.fillStyle = '#fff'
      context.font = '700 126px Arial, sans-serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillText('</>', SHAPE_WIDTH / 2, SHAPE_HEIGHT / 2)
    },
    (context) => {
      context.strokeStyle = '#fff'
      context.lineWidth = 9
      const cards = [
        [80, 50], [220, 50], [360, 50],
        [80, 170], [220, 170], [360, 170],
      ]
      cards.forEach(([x, y]) => {
        context.strokeRect(x, y, 115, 90)
        context.fillRect(x + 12, y + 14, 91, 5)
        context.fillRect(x + 12, y + 28, 65, 4)
        context.fillRect(x + 12, y + 68, 42, 4)
      })
    },
    (context) => {
      context.strokeStyle = '#fff'
      context.lineWidth = 11
      context.lineJoin = 'round'
      context.beginPath()
      context.moveTo(100, 75)
      context.lineTo(500, 75)
      context.lineTo(500, 235)
      context.lineTo(100, 235)
      context.closePath()
      context.stroke()
      context.beginPath()
      context.moveTo(105, 85)
      context.lineTo(300, 175)
      context.lineTo(495, 85)
      context.stroke()
    },
  ]
}

function readColor(value) {
  const match = value.trim().match(/^#([\da-f]{6})$/i)
  if (!match) return [255, 255, 255]
  const color = match[1]
  return [
    parseInt(color.slice(0, 2), 16),
    parseInt(color.slice(2, 4), 16),
    parseInt(color.slice(4, 6), 16),
  ]
}

function mixColor(from, to, amount) {
  return from.map((channel, index) => Math.round(channel + (to[index] - channel) * amount))
}

function colorString([red, green, blue]) {
  return `rgb(${red}, ${green}, ${blue})`
}

export default function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const root = document.documentElement
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobileQuery = window.matchMedia('(max-width: 640px)')
    const lowPower = navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 4
    const scrollPosition = { value: window.scrollY }
    const mouse = { x: -1000, y: -1000 }
    let width = 0
    let height = 0
    let pixelRatio = 1
    let frameId = 0
    let disposed = false
    let particles = []
    let shapePoints = []
    let anchors = []
    let startColor = readColor(getComputedStyle(root).getPropertyValue('--particle-start'))
    let endColor = readColor(getComputedStyle(root).getPropertyValue('--particle-end'))
    let targetStartColor = startColor
    let targetEndColor = endColor
    let opacity = Number(getComputedStyle(root).getPropertyValue('--particle-opacity')) || 0.35

    const setThemeColors = () => {
      const styles = getComputedStyle(root)
      targetStartColor = readColor(styles.getPropertyValue('--particle-start'))
      targetEndColor = readColor(styles.getPropertyValue('--particle-end'))
      opacity = Number(styles.getPropertyValue('--particle-opacity')) || 0.35
      if (reducedMotion.matches) {
        startColor = targetStartColor
        endColor = targetEndColor
      }
      draw()
    }

    const updateAnchors = () => {
      anchors = Array.from(document.querySelectorAll('[data-particle-stage]'))
        .map((element) => {
          const bounds = element.getBoundingClientRect()
          return {
            shapeIndex: SHAPE_NAMES.indexOf(element.dataset.particleStage),
            top: bounds.top + window.scrollY + bounds.height / 2,
            height: bounds.height,
          }
        })
        .filter(({ height, shapeIndex }) => height > 0 && shapeIndex >= 0)
        .sort((first, second) => first.top - second.top)
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      const count = mobileQuery.matches || lowPower ? 260 : 720
      if (particles.length !== count) {
        shapePoints = createShapeDrawers().map((drawer) => sampleShape(drawer, count))
        particles = Array.from({ length: count }, () => ({
          x: width * 0.72,
          y: height * 0.55,
          phase: Math.random() * Math.PI * 2,
        }))
      }
      updateAnchors()
      draw()
    }

    const getShapePosition = () => {
      if (anchors.length < 2) return { from: 0, to: 0, amount: 0 }
      const viewCenter = scrollPosition.value + height * 0.52
      if (viewCenter <= anchors[0].top) return { from: 0, to: 0, amount: 0 }
      for (let index = 0; index < anchors.length - 1; index += 1) {
        const start = anchors[index].top
        const end = anchors[index + 1].top
        if (viewCenter <= end) {
          const span = Math.max(end - start, 1)
          return {
            from: anchors[index].shapeIndex,
            to: anchors[index + 1].shapeIndex,
            amount: Math.max(0, Math.min(1, (viewCenter - start) / span)),
          }
        }
      }
      const last = anchors[anchors.length - 1].shapeIndex
      return { from: last, to: last, amount: 0 }
    }

    function draw(time = performance.now()) {
      if (disposed || document.hidden || !particles.length) return
      const { from, to, amount } = getShapePosition()
      const desktop = !mobileQuery.matches
      const shapeWidth = Math.min(width * (desktop ? 0.47 : 0.82), 570)
      const shapeHeight = shapeWidth * (SHAPE_HEIGHT / SHAPE_WIDTH)
      const centerX = desktop ? width * 0.75 : width * 0.5
      const centerY = desktop ? height * 0.58 : height * 0.78
      const originX = centerX - shapeWidth / 2
      const originY = centerY - shapeHeight / 2
      const motionAmount = reducedMotion.matches ? 0 : 1
      const easing = reducedMotion.matches ? 1 : 0.075
      const colorEase = reducedMotion.matches ? 1 : 0.045

      startColor = mixColor(startColor, targetStartColor, colorEase)
      endColor = mixColor(endColor, targetEndColor, colorEase)
      context.clearRect(0, 0, width, height)

      particles.forEach((particle, index) => {
        const first = shapePoints[from]?.[index] || { x: 0.5, y: 0.5 }
        const second = shapePoints[to]?.[index] || first
        const targetX = originX + (first.x + (second.x - first.x) * amount) * shapeWidth
        const targetY = originY + (first.y + (second.y - first.y) * amount) * shapeHeight
        const driftX = Math.sin(time * 0.00055 + particle.phase) * 2.2 * motionAmount
        const driftY = Math.cos(time * 0.00045 + particle.phase) * 2.2 * motionAmount
        let desiredX = targetX + driftX
        let desiredY = targetY + driftY

        const distanceX = particle.x - mouse.x
        const distanceY = particle.y - mouse.y
        const distance = Math.hypot(distanceX, distanceY)
        if (motionAmount && distance > 0 && distance < 105) {
          const force = ((105 - distance) / 105) * 13
          desiredX += (distanceX / distance) * force
          desiredY += (distanceY / distance) * force
        }

        particle.x += (desiredX - particle.x) * easing
        particle.y += (desiredY - particle.y) * easing

        const colorAmount = first.x * 0.65 + 0.15
        const color = mixColor(startColor, endColor, colorAmount)
        context.fillStyle = colorString(color)
        context.globalAlpha = opacity * (0.48 + ((index % 5) / 10))
        context.beginPath()
        context.arc(particle.x, particle.y, desktop ? 1.35 : 1.15, 0, Math.PI * 2)
        context.fill()
      })
      context.globalAlpha = 1
    }

    const animate = (time) => {
      if (disposed || document.hidden || reducedMotion.matches) {
        frameId = 0
        return
      }
      draw(time)
      frameId = requestAnimationFrame(animate)
    }

    const startAnimation = () => {
      if (!document.hidden && !reducedMotion.matches && !frameId) {
        frameId = requestAnimationFrame(animate)
      } else {
        draw()
      }
    }

    const onPointerMove = (event) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    const onScrollUpdate = (self) => {
      scrollPosition.value = self.scroll()
      if (reducedMotion.matches) draw()
    }

    const scrollTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: onScrollUpdate,
      onRefresh: updateAnchors,
    })
    const themeObserver = new MutationObserver(setThemeColors)
    themeObserver.observe(root, { attributes: true, attributeFilter: ['class'] })
    const visibilityChange = () => {
      if (document.hidden) {
        if (frameId) cancelAnimationFrame(frameId)
        frameId = 0
      } else {
        startAnimation()
      }
    }

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('visibilitychange', visibilityChange)
    reducedMotion.addEventListener('change', startAnimation)
    mobileQuery.addEventListener('change', resize)
    resize()
    scrollTrigger.refresh()
    startAnimation()

    return () => {
      disposed = true
      if (frameId) cancelAnimationFrame(frameId)
      scrollTrigger.kill()
      themeObserver.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', visibilityChange)
      reducedMotion.removeEventListener('change', startAnimation)
      mobileQuery.removeEventListener('change', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />
}
