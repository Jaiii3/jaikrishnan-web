import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'

// "Let's connect": a braided black rope is lowered from the top of the screen with an email card clipped to it. The
// page scrolls down to Contact while the card swings under the rope, the rope winches it down over the message box and
// lets go, the card falls, lands with a small squash, bounces once, settles and drops into the message field. Then the
// rope is pulled back up.
//
// The rope is a Verlet chain (points joined by fixed-length links, pulled down by gravity), so it sways, lags behind the
// moving anchor and settles on its own. It is drawn as a shaded cord: a soft cast shadow, a pale rim so it reads on the
// black sections, the black body, slanted strands for the twist and a thin highlight. The card (called the letter in the
// code) is a rigid body hanging from the last link, then in free fall.

const POINTS = 26
const STEP = 1 / 120 // physics step, in seconds
const GRAVITY = 1900 // rope, px/s²
const FALL_GRAVITY = 2600 // scroll, px/s²
const DAMPING = 0.9965 // per step: the sway dies out in a couple of seconds
const SCROLL_W = 150
const SCROLL_H = 125
const HALF_X = 75 // the card's centre inside its box
const HALF_Y = 75
const RING_TO_CENTRE = 67.5 // from the rope end to the middle of the scroll, px
const ROPE_WIDTH = 4.4
const INK = '#111111'
const PAPER = '#F4F4F4'

const clamp = (v, min = 0, max = 1) => Math.min(Math.max(v, min), max)
const lerp = (a, b, t) => a + (b - a) * t
const easeOut = (t) => 1 - (1 - t) ** 3
const easeIn = (t) => t ** 3
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

const absTop = (selector) => document.querySelector(selector).getBoundingClientRect().top + window.scrollY

// The middle of the message box, in viewport pixels right now.
function messageCentre() {
  const el = document.querySelector('#message') ?? document.querySelector('#contact')
  const r = el.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

// A flat, rounded email card hanging from the rope by a small clip. Only the app's own colours: paper greys and ink.
function Letter() {
  return (
    <svg viewBox="0 0 120 100" width={SCROLL_W} height={SCROLL_H} className="block overflow-visible [filter:drop-shadow(0_14px_16px_rgba(17,17,17,0.32))]">
      <defs>
        <linearGradient id="letter-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E9E9E9" />
        </linearGradient>
      </defs>
      {/* Thin black ring on the rope end, a short stem, and a small pill clip holding the card. */}
      <circle cx="60" cy="6" r="4.5" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M60 10.5v9" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <rect x="52" y="18" width="16" height="9" rx="4.5" fill={INK} />
      {/* A flat, rounded envelope with a single chevron for the flap. */}
      <rect x="10" y="26" width="100" height="66" rx="13" fill="url(#letter-paper)" stroke="rgba(17,17,17,0.12)" />
      <path d="M10 44 60 72 110 44" fill="none" stroke="rgba(17,17,17,0.34)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* Black badge with an arrow. */}
      <circle cx="60" cy="72" r="9" fill={INK} />
      <path d="M56.5 75.5 63.5 68.5M58 68.5h5.5V74" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Scene({ anchor, onDone }) {
  const canvasRef = useRef(null)
  const letterRef = useRef(null)
  const doneRef = useRef(onDone)
  const [ripple, setRipple] = useState(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const letter = letterRef.current
    const root = document.documentElement
    const savedBehavior = root.style.scrollBehavior
    const vw = window.innerWidth
    const vh = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = vw * dpr
    canvas.height = vh * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    // The plan: where the page ends up, where the rope hangs from, how long it is.
    const startScroll = window.scrollY
    const firstTarget = messageCentre()
    const finalScroll = clamp(
      Math.max(absTop('#contact'), firstTarget.y + startScroll - 0.62 * vh),
      0,
      Math.max(0, root.scrollHeight - vh)
    )
    const scrolls = Math.abs(finalScroll - startScroll) > 40
    const scrollDuration = scrolls ? Math.min(3.2, 1.6 + Math.abs(finalScroll - startScroll) / 3500) : 1.2
    const carryLength = clamp(vh * 0.28, 170, 310)
    const fromX = clamp(anchor.x, 30, vw - 30)
    const toX = clamp(firstTarget.x, 40, vw - 40)

    // Timeline, in seconds.
    const T_SCROLL = 0.55
    const T_WINCH = T_SCROLL + scrollDuration + 0.1
    const WINCH = 0.8
    const T_RELEASE = T_WINCH + WINCH + 0.12

    // Rope state.
    const px = new Float32Array(POINTS)
    const py = new Float32Array(POINTS)
    const ox = new Float32Array(POINTS)
    const oy = new Float32Array(POINTS)
    const inverseMass = new Float32Array(POINTS).fill(1)
    inverseMass[0] = 0
    inverseMass[POINTS - 1] = 0.3 // the scroll makes the end heavy
    let ax = fromX
    let ay = -(carryLength + 120)
    let length = carryLength
    for (let i = 0; i < POINTS; i++) {
      px[i] = ox[i] = ax
      py[i] = oy[i] = ay + (length * i) / (POINTS - 1)
    }

    // Scroll state: while carried it follows the rope end; once released it is a falling body.
    const body = { x: 0, y: 0, vx: 0, vy: 0, angle: 0, spin: 0 }
    let phase = 'carry' // carry → fall → landed → slide → gone
    let previousAngle = 0
    let bounced = false
    let impactAt = -10
    let landedAt = 0
    let winchLength = carryLength
    let winchSet = false
    let retractAt = null
    let target = firstTarget
    let finished = false
    let raf = 0
    let last = performance.now()
    let t = 0
    let accumulator = 0

    root.style.scrollBehavior = 'auto' // the global smooth scroll would fight the frame-by-frame scroll

    const physics = () => {
      px[0] = ax
      py[0] = ay
      for (let i = 1; i < POINTS; i++) {
        const vx = (px[i] - ox[i]) * DAMPING
        const vy = (py[i] - oy[i]) * DAMPING
        ox[i] = px[i]
        oy[i] = py[i]
        px[i] += vx
        py[i] += vy + GRAVITY * STEP * STEP
      }
      const segment = length / (POINTS - 1)
      for (let pass = 0; pass < 16; pass++) {
        for (let i = 0; i < POINTS - 1; i++) {
          const dx = px[i + 1] - px[i]
          const dy = py[i + 1] - py[i]
          const d = Math.hypot(dx, dy) || 1e-6
          const k = (d - segment) / d
          const w = inverseMass[i] + inverseMass[i + 1]
          px[i] += (dx * k * inverseMass[i]) / w
          py[i] += (dy * k * inverseMass[i]) / w
          px[i + 1] -= (dx * k * inverseMass[i + 1]) / w
          py[i + 1] -= (dy * k * inverseMass[i + 1]) / w
        }
        px[0] = ax
        py[0] = ay
      }
    }

    // The smooth curve through the rope points, resampled every few pixels with its direction at each sample.
    const sampleRope = (spacing) => {
      const raw = [[px[0], py[0]]]
      for (let i = 1; i < POINTS - 1; i++) {
        const sx = raw[raw.length - 1][0]
        const sy = raw[raw.length - 1][1]
        const ex = (px[i] + px[i + 1]) / 2
        const ey = (py[i] + py[i + 1]) / 2
        for (let s = 1; s <= 4; s++) {
          const u = s / 4
          raw.push([(1 - u) ** 2 * sx + 2 * (1 - u) * u * px[i] + u * u * ex, (1 - u) ** 2 * sy + 2 * (1 - u) * u * py[i] + u * u * ey])
        }
      }
      raw.push([px[POINTS - 1], py[POINTS - 1]])
      const out = []
      let carry = 0
      for (let i = 1; i < raw.length; i++) {
        const [x0, y0] = raw[i - 1]
        const [x1, y1] = raw[i]
        const d = Math.hypot(x1 - x0, y1 - y0)
        if (!d) continue
        const tx = (x1 - x0) / d
        const ty = (y1 - y0) / d
        for (let s = spacing - carry; s <= d; s += spacing) out.push([x0 + tx * s, y0 + ty * s, tx, ty])
        carry = (carry + d) % spacing
      }
      return out
    }

    const drawRope = () => {
      ctx.clearRect(0, 0, vw, vh)
      const path = new Path2D()
      path.moveTo(px[0], py[0])
      for (let i = 1; i < POINTS - 1; i++) path.quadraticCurveTo(px[i], py[i], (px[i] + px[i + 1]) / 2, (py[i] + py[i + 1]) / 2)
      path.lineTo(px[POINTS - 1], py[POINTS - 1])
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'

      // 1. Soft cast shadow on the page, thrown down and to the right.
      ctx.save()
      ctx.shadowColor = 'rgba(17,17,17,0.34)'
      ctx.shadowBlur = 10 * dpr
      ctx.shadowOffsetX = 7 * dpr
      ctx.shadowOffsetY = 15 * dpr
      ctx.strokeStyle = INK
      ctx.lineWidth = ROPE_WIDTH
      ctx.stroke(path)
      ctx.restore()

      // 2. A pale rim, so the black cord still reads against the black sections.
      ctx.strokeStyle = 'rgba(244,244,244,0.5)'
      ctx.lineWidth = ROPE_WIDTH + 1.4
      ctx.stroke(path)

      // 3. The cord itself.
      ctx.strokeStyle = INK
      ctx.lineWidth = ROPE_WIDTH
      ctx.stroke(path)

      // 4. Slanted strands for the twist, and a thin highlight along the lit side.
      const samples = sampleRope(3.6)
      ctx.lineCap = 'butt'
      ctx.strokeStyle = 'rgba(244,244,244,0.2)'
      ctx.lineWidth = 0.9
      ctx.beginPath()
      for (const [x, y, tx, ty] of samples) {
        const nx = -ty
        const ny = tx
        const h = ROPE_WIDTH / 2 - 0.3
        ctx.moveTo(x - nx * h - tx * 1.2, y - ny * h - ty * 1.2)
        ctx.lineTo(x + nx * h + tx * 1.2, y + ny * h + ty * 1.2)
      }
      ctx.stroke()
      ctx.strokeStyle = 'rgba(255,255,255,0.34)'
      ctx.lineWidth = 0.8
      ctx.lineCap = 'round'
      ctx.beginPath()
      samples.forEach(([x, y, tx, ty], i) => {
        const hx = x + ty * 1.1 // the normal that points up and to the left
        const hy = y - tx * 1.1
        if (i === 0) ctx.moveTo(hx, hy)
        else ctx.lineTo(hx, hy)
      })
      ctx.stroke()
    }

    // A soft contact shadow on the page under the scroll: faint and wide while it is high, darker and tighter as it nears the box.
    const drawGroundShadow = () => {
      if (!winchSet || phase === 'gone' || phase === 'slide') return
      const ground = target.y + 14
      const gap = Math.max(0, ground - body.y)
      const closeness = 1 - clamp(gap / 340)
      if (closeness <= 0) return
      ctx.save()
      ctx.translate(body.x + 10, ground)
      ctx.scale(1, 0.22)
      const radius = lerp(86, 52, closeness)
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, radius)
      g.addColorStop(0, `rgba(0,0,0,${0.34 * closeness})`)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(0, 0, radius, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    const placeLetter = (scale = 1, opacity = 1, sx = 1, sy = 1) => {
      letter.style.opacity = String(opacity)
      letter.style.transform = `translate(${body.x - HALF_X}px, ${body.y - HALF_Y}px) rotate(${body.angle}rad) scale(${scale * sx}, ${scale * sy})`
    }

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      t += dt
      accumulator += dt

      // Anchor: lowered from above the screen, carried across while the page scrolls, finally lifted away.
      if (retractAt === null) ay = lerp(-(carryLength + 120), -12, easeOut(clamp(t / 1.05)))
      else ay = lerp(-12, -(winchLength + 150), easeIn(clamp((t - retractAt) / 1.05)))
      const pScroll = clamp((t - T_SCROLL) / scrollDuration)
      ax = lerp(fromX, toX, easeInOut(pScroll))
      if (scrolls && t >= T_SCROLL && pScroll <= 1) window.scrollTo(0, lerp(startScroll, finalScroll, easeInOut(pScroll)))

      // Winch: the rope pays out until the scroll hangs just over the message box.
      if (t >= T_WINCH && !winchSet) {
        winchSet = true
        target = messageCentre()
        winchLength = Math.max(110, target.y - 205 + 12)
      }
      if (retractAt === null) length = lerp(carryLength, winchLength, easeInOut(clamp((t - T_WINCH) / WINCH)))

      while (accumulator >= STEP) {
        physics()
        accumulator -= STEP
      }
      if (winchSet && phase !== 'carry' && phase !== 'fall') target = messageCentre()
      drawRope()
      if (winchSet) {
        // The shadow goes underneath the rope, so it is drawn on its own pass in front of nothing but the page.
        ctx.save()
        ctx.globalCompositeOperation = 'destination-over'
        drawGroundShadow()
        ctx.restore()
      }

      // Scroll.
      const end = POINTS - 1
      if (phase === 'carry') {
        const dx = px[end] - px[end - 3]
        const dy = py[end] - py[end - 3]
        const d = Math.hypot(dx, dy) || 1
        body.angle = -Math.atan2(dx, dy)
        body.x = px[end] + (dx / d) * RING_TO_CENTRE
        body.y = py[end] + (dy / d) * RING_TO_CENTRE
        body.spin = (body.angle - previousAngle) / Math.max(dt, 1e-3)
        previousAngle = body.angle
        placeLetter()
        if (t >= T_RELEASE) {
          // Let go: the scroll keeps the speed it had and starts to tumble.
          body.vx = ((px[end] - ox[end]) / STEP) * 0.9
          body.vy = (py[end] - oy[end]) / STEP
          body.spin = body.spin * 0.8 + 0.8
          inverseMass[end] = 1
          phase = 'fall'
        }
      } else if (phase === 'fall') {
        target = messageCentre()
        body.vy += FALL_GRAVITY * dt
        body.x += body.vx * dt
        body.y += body.vy * dt
        body.angle += body.spin * dt
        body.spin *= 0.992
        if (body.y >= target.y - 6) {
          body.y = target.y - 6
          impactAt = t
          if (!bounced) {
            bounced = true
            body.vy = -body.vy * 0.3
            body.vx *= 0.4
            body.spin *= 0.35
          } else {
            phase = 'landed'
            landedAt = t
            retractAt = t + 0.12
            setRipple({ x: target.x, y: target.y })
            const card = document.querySelector('#message')?.closest('[data-tone]')
            card?.animate(
              [
                { transform: 'scale(1)', filter: 'brightness(1)' },
                { transform: 'scale(1.012)', filter: 'brightness(1.18)', offset: 0.35 },
                { transform: 'scale(1)', filter: 'brightness(1)' },
              ],
              { duration: 780, easing: 'ease-out' }
            )
          }
        }
        // A small squash on each impact, so the roll looks like it has weight.
        const squash = clamp(1 - (t - impactAt) / 0.22)
        placeLetter(1, 1, 1 + 0.07 * squash, 1 - 0.11 * squash)
      } else if (phase === 'landed') {
        // Settle with a slight tilt, like a roll lying on a desk, then slide in.
        body.angle = lerp(body.angle, -0.26, 1 - Math.exp(-14 * dt))
        const squash = clamp(1 - (t - impactAt) / 0.22)
        placeLetter(1, 1, 1 + 0.07 * squash, 1 - 0.11 * squash)
        if (t - landedAt > 0.3) phase = 'slide'
      } else if (phase === 'slide') {
        const q = easeIn(clamp((t - landedAt - 0.3) / 0.5))
        body.y += 16 * dt
        placeLetter(lerp(1, 0.6, q), 1 - q)
        if (q >= 1) phase = 'gone'
      }

      if (phase === 'gone' && retractAt !== null && t > retractAt + 1.1) finished = true
      if (finished) {
        doneRef.current()
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      root.style.scrollBehavior = savedBehavior
    }
  }, [anchor])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div
        ref={letterRef}
        className="absolute left-0 top-0 will-change-transform"
        style={{ width: SCROLL_W, height: SCROLL_H, transformOrigin: `${HALF_X}px ${HALF_Y}px`, opacity: 0 }}
      >
        <Letter />
      </div>
      {ripple && (
        <>
          {[0, 0.12, 0.24].map((delay) => (
            <motion.span
              key={delay}
              className="absolute size-12 rounded-full border border-text-primary/60"
              style={{ left: ripple.x - 24, top: ripple.y - 24 }}
              initial={{ scale: 0.4, opacity: 0.8 }}
              animate={{ scale: 4.5, opacity: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay }}
            />
          ))}
        </>
      )}
    </div>
  )
}

export default function WebDrop() {
  const [run, setRun] = useState(null)

  useEffect(() => {
    const start = (e) => setRun((current) => current ?? { ...e.detail, id: Date.now() })
    window.addEventListener('web-drop', start)
    return () => window.removeEventListener('web-drop', start)
  }, [])

  const done = useMemo(() => () => setRun(null), [])
  return run ? <Scene key={run.id} anchor={run} onDone={done} /> : null
}
