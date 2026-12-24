/**
 * Rising fog drawn on a canvas. Soft puffs rise from the bottom; the pointer
 * (mouse, or a finger swiping) pushes them aside and drags them along, which
 * stretches them into streaks that slowly settle again.
 *
 * Mobile first: the canvas runs at half resolution (the fog is blurry anyway),
 * listeners are passive so scrolling is never blocked, and nothing runs while
 * the tab is hidden. With reduced motion the fog is drawn once and stands still.
 */

type Puff = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  alpha: number
  age: number
  rise: number
  phase: number
}

/** Canvas pixels per CSS pixel. */
const SCALE = 0.5
/** Rise speed as a share of the canvas height per second. */
const RISE = 0.012
/** How fast a stirred puff settles back to rising (per second). */
const SETTLE = 0.8
/** Strongest opacity of one puff; overlapping puffs add up. */
const MAX_ALPHA = 0.08

const random = (min: number, max: number) => min + Math.random() * (max - min)
const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v))

/** A white disc fading to fully transparent at its edge. */
function makeSprite(): HTMLCanvasElement {
  const size = 128
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = size
  const ctx = sprite.getContext('2d')!
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgb(255 255 255 / 1)')
  g.addColorStop(0.35, 'rgb(255 255 255 / 0.6)')
  g.addColorStop(0.7, 'rgb(255 255 255 / 0.15)')
  g.addColorStop(1, 'rgb(255 255 255 / 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return sprite
}

/** Starts the fog on `canvas` and returns a function that stops it. */
export function startFog(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  const sprite = makeSprite()
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let w = 0
  let h = 0
  let puffs: Puff[] = []
  let frame = 0
  let last = 0
  let time = 0

  const pointer = { x: 0, y: 0, vx: 0, vy: 0, t: 0, moved: 0 }

  function newPuff(y: number): Puff {
    return {
      x: random(-0.1, 1.1) * w,
      y,
      vx: 0,
      vy: 0,
      r: random(0.7, 1.1) * (0.18 * w + 0.15 * h),
      alpha: random(0.6, 1) * MAX_ALPHA,
      age: 0,
      rise: random(0.8, 1.2) * RISE * h,
      phase: random(0, Math.PI * 2),
    }
  }

  function fill() {
    const count = Math.round(clamp(14 + w / 30, 16, 40))
    puffs = Array.from({ length: count }, () => {
      const p = newPuff(random(0.15, 1.1) * h)
      p.age = 10
      return p
    })
  }

  function resize() {
    const nw = Math.max(1, Math.round(canvas.clientWidth * SCALE))
    const nh = Math.max(1, Math.round(canvas.clientHeight * SCALE))
    if (nw === w && nh === h) return
    // Keep puffs where they are on screen instead of starting over.
    for (const p of puffs) {
      p.x *= nw / w
      p.y *= nh / h
    }
    const first = w === 0
    canvas.width = w = nw
    canvas.height = h = nh
    if (first) fill()
    if (motion.matches) draw()
  }

  function step(dt: number) {
    time += dt
    const stirring = performance.now() - pointer.moved < 120
    const reach = 0.12 * w + 0.1 * h
    for (const p of puffs) {
      const baseVx = Math.sin(time * 0.15 + p.phase) * 0.01 * w
      const baseVy = -p.rise

      if (stirring) {
        const dx = p.x - pointer.x
        const dy = p.y - pointer.y
        const d = Math.hypot(dx, dy) || 1
        const r = reach + p.r * 0.4
        if (d < r) {
          const f = (1 - d / r) ** 2
          // Drag along with the pointer, and push a little aside.
          const pull = Math.min(1, dt * 5) * f
          p.vx += (pointer.vx - p.vx) * pull
          p.vy += (pointer.vy - p.vy) * pull
          p.vx += (dx / d) * f * 0.4 * h * dt
          p.vy += (dy / d) * f * 0.4 * h * dt
        }
      }

      const settle = Math.exp(-dt * SETTLE)
      p.vx = baseVx + (p.vx - baseVx) * settle
      p.vy = baseVy + (p.vy - baseVy) * settle
      const max = 1.5 * h
      p.vx = clamp(p.vx, -max, max)
      p.vy = clamp(p.vy, -max, max)

      p.x += p.vx * dt
      p.y += p.vy * dt
      p.age += dt

      if (p.y + p.r < 0.1 * h || p.x < -p.r * 1.5 || p.x > w + p.r * 1.5) {
        Object.assign(p, newPuff(h + random(0.1, 0.4) * p.r))
      }
    }
  }

  function draw() {
    ctx!.clearRect(0, 0, w, h)
    for (const p of puffs) {
      // Fade in after spawning, and out towards the top of the canvas.
      const fadeIn = Math.min(1, p.age / 3)
      const fadeOut = clamp((p.y / h - 0.05) / 0.45, 0, 1)
      const a = p.alpha * fadeIn * fadeOut
      if (a <= 0.002) continue

      // Stretch along the stirred motion: these are the streaks.
      const rx = p.vx - Math.sin(time * 0.15 + p.phase) * 0.01 * w
      const ry = p.vy + p.rise
      const speed = Math.hypot(rx, ry)
      const stretch = 1 + Math.min(2.5, speed / (0.15 * h))

      ctx!.globalAlpha = a
      ctx!.setTransform(1, 0, 0, 1, p.x, p.y)
      if (stretch > 1.01) {
        ctx!.rotate(Math.atan2(ry, rx))
        ctx!.scale(stretch, 1 / Math.sqrt(stretch))
      }
      ctx!.drawImage(sprite, -p.r, -p.r, p.r * 2, p.r * 2)
    }
    ctx!.setTransform(1, 0, 0, 1, 0, 0)
    ctx!.globalAlpha = 1
  }

  function loop(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    step(dt)
    draw()
    frame = requestAnimationFrame(loop)
  }

  function play() {
    cancelAnimationFrame(frame)
    frame = 0
    if (motion.matches || document.hidden) return
    last = performance.now()
    frame = requestAnimationFrame(loop)
  }

  function move(clientX: number, clientY: number) {
    const rect = canvas.getBoundingClientRect()
    const x = (clientX - rect.left) * (w / rect.width)
    const y = (clientY - rect.top) * (h / rect.height)
    const now = performance.now()
    const dt = (now - pointer.t) / 1000
    if (dt > 0 && dt < 0.1) {
      // Smoothed, so a single jittery event does not fling the fog.
      pointer.vx += ((x - pointer.x) / dt - pointer.vx) * 0.5
      pointer.vy += ((y - pointer.y) / dt - pointer.vy) * 0.5
    } else {
      pointer.vx = pointer.vy = 0
    }
    pointer.x = x
    pointer.y = y
    pointer.t = pointer.moved = now
  }

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== 'touch') move(e.clientX, e.clientY)
  }
  // Touch moves keep coming while the page scrolls, unlike pointer events.
  const onTouch = (e: TouchEvent) => {
    const t = e.touches[0]
    if (t) move(t.clientX, t.clientY)
  }

  const resizer = new ResizeObserver(resize)
  resizer.observe(canvas)
  resize()
  addEventListener('pointermove', onPointer, { passive: true })
  addEventListener('touchmove', onTouch, { passive: true })
  document.addEventListener('visibilitychange', play)
  motion.addEventListener('change', play)
  play()

  return () => {
    cancelAnimationFrame(frame)
    resizer.disconnect()
    removeEventListener('pointermove', onPointer)
    removeEventListener('touchmove', onTouch)
    document.removeEventListener('visibilitychange', play)
    motion.removeEventListener('change', play)
  }
}
