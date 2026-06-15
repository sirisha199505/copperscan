import { useCallback, useEffect, useRef, useState } from 'react'

const COLORS = {
  reference: '#7c3aed', // violet
  wire: '#f97316', // copper-orange
}

const SAMPLE_PX = 4 // min display-pixel distance between freehand samples
const MOVE_THRESHOLD = 4 // ignore tiny drags

// Drag-to-draw overlay. No taps, no dots — everything is a drawn line.
//   - reference step: drag a straight line across the reference object (scale)
//   - wire / trace:   drag freehand along the wire (its full length)
//   - wire / coil:    drag a straight line across one loop (its diameter)
// Points are stored in the image's natural-pixel coordinates.
export default function CalibrationCanvas({
  src,
  referencePoints,
  wirePoints,
  loopMode = false,
  straightWire = false,
  step = 'reference',
  onReferenceLine,
  onWirePath,
  onLoopLine,
}) {
  const imgRef = useRef(null)
  const canvasRef = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [natural, setNatural] = useState({ w: 0, h: 0 })

  const drawing = useRef(false)
  const moved = useRef(false)
  const startDisp = useRef(null)
  const lastDisp = useRef(null)
  const lineStart = useRef(null)
  const stroke = useRef([])

  // Freehand (curved wire) vs line (reference, coil loop, or straight wire).
  const isFreehand = step === 'wire' && !loopMode && !straightWire
  const isLine = step === 'reference' || (step === 'wire' && (loopMode || straightWire))

  const measure = useCallback(() => {
    const img = imgRef.current
    if (!img) return
    setSize({ w: img.clientWidth, h: img.clientHeight })
    if (img.naturalWidth) setNatural({ w: img.naturalWidth, h: img.naturalHeight })
  }, [])

  useEffect(() => {
    const img = imgRef.current
    if (!img) return
    const ro = new ResizeObserver(measure)
    ro.observe(img)
    return () => ro.disconnect()
  }, [measure])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !size.w || !natural.w) return

    canvas.width = size.w
    canvas.height = size.h
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, size.w, size.h)

    const toDisp = (p) => ({ x: (p.x / natural.w) * size.w, y: (p.y / natural.h) * size.h })

    const drawLine = (points, color, lineWidth = 4) => {
      if (points.length < 2) return
      const pts = points.map(toDisp)
      const trace = (w, c) => {
        ctx.strokeStyle = c
        ctx.lineWidth = w
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.beginPath()
        ctx.moveTo(pts[0].x, pts[0].y)
        pts.slice(1).forEach((p) => ctx.lineTo(p.x, p.y))
        ctx.stroke()
      }
      // white halo first so the line stays visible on any background
      trace(lineWidth + 3, 'rgba(255,255,255,0.9)')
      trace(lineWidth, color)
    }

    // Coil mode: show the loop as a dashed circle (diameter = the drawn line).
    if (loopMode && wirePoints.length >= 2) {
      const a = toDisp(wirePoints[0])
      const b = toDisp(wirePoints[1])
      const cx = (a.x + b.x) / 2
      const cy = (a.y + b.y) / 2
      const r = Math.hypot(a.x - b.x, a.y - b.y) / 2
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.strokeStyle = COLORS.wire
      ctx.lineWidth = 2
      ctx.setLineDash([6, 5])
      ctx.stroke()
      ctx.setLineDash([])
    }

    drawLine(referencePoints, COLORS.reference, 3)
    drawLine(wirePoints, COLORS.wire, 4)
  }, [referencePoints, wirePoints, size, natural, loopMode])

  function dispXY(e) {
    const rect = canvasRef.current.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  function toNatural(e) {
    const rect = canvasRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * natural.w
    const y = ((e.clientY - rect.top) / rect.height) * natural.h
    return { x: Math.round(x), y: Math.round(y) }
  }

  function emitLine(pts) {
    if (step === 'reference') onReferenceLine?.(pts)
    else if (loopMode) onLoopLine?.(pts)
    else onWirePath?.(pts) // straight wire = a 2-point path
  }

  function onPointerDown(e) {
    if (!natural.w) return
    canvasRef.current.setPointerCapture?.(e.pointerId)
    drawing.current = true
    moved.current = false
    const d = dispXY(e)
    startDisp.current = d
    lastDisp.current = d
    const nat = toNatural(e)
    lineStart.current = nat
    stroke.current = isFreehand ? [nat] : []
  }

  function onPointerMove(e) {
    if (!drawing.current) return
    const d = dispXY(e)
    if (Math.hypot(d.x - startDisp.current.x, d.y - startDisp.current.y) > MOVE_THRESHOLD) {
      moved.current = true
    }
    if (!moved.current) return
    if (isFreehand) {
      if (Math.hypot(d.x - lastDisp.current.x, d.y - lastDisp.current.y) >= SAMPLE_PX) {
        stroke.current.push(toNatural(e))
        lastDisp.current = d
        onWirePath?.([...stroke.current])
      }
    } else if (isLine) {
      emitLine([lineStart.current, toNatural(e)])
    }
  }

  function onPointerUp(e) {
    if (!drawing.current) return
    drawing.current = false
    if (!moved.current) return // a tap with no drag does nothing
    if (isFreehand) {
      if (stroke.current.length >= 2) onWirePath?.([...stroke.current])
    } else if (isLine) {
      emitLine([lineStart.current, toNatural(e)])
    }
    stroke.current = []
  }

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900/5">
      <img
        ref={imgRef}
        src={src}
        alt="Uploaded wire"
        onLoad={measure}
        className="block w-full select-none"
        draggable={false}
      />
      <canvas
        ref={canvasRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  )
}
