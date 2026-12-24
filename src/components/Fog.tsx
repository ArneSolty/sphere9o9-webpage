import { useEffect, useRef } from 'react'
import { startFog } from '../fog.ts'

/** Decorative rising fog behind the page content. */
function Fog() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => (canvas.current ? startFog(canvas.current) : undefined), [])
  return <canvas ref={canvas} className="fog" aria-hidden="true" />
}

export default Fog
