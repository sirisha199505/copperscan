// Client-side measurement so the running length updates instantly as the user
// taps along the wire. The backend recomputes the same way on save, so the
// stored value is authoritative — this is just for live feedback.

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

export function pathLength(points) {
  let total = 0
  for (let i = 1; i < points.length; i++) total += distance(points[i - 1], points[i])
  return total
}

// Returns { length_cm, length_m, pixels_per_cm, reference_real_cm } or null
// when there isn't enough information yet.
export function measure(referencePoints, wirePoints, referenceRealCm) {
  if (referencePoints.length < 2) return null
  if (!(referenceRealCm > 0)) return null
  if (wirePoints.length < 2) return null

  const refPixels = distance(referencePoints[0], referencePoints[1])
  if (refPixels <= 0) return null

  const pixelsPerCm = refPixels / referenceRealCm
  const wirePixels = pathLength(wirePoints)
  const lengthCm = wirePixels / pixelsPerCm

  return {
    length_cm: Math.round(lengthCm * 100) / 100,
    length_m: Math.round((lengthCm / 100) * 1000) / 1000,
    pixels_per_cm: pixelsPerCm,
    reference_real_cm: referenceRealCm,
  }
}

// Coil estimate: length ≈ turns × circumference of one loop.
export function measureCoil(referencePoints, loopPoints, referenceRealCm, turns) {
  if (referencePoints.length < 2) return null
  if (!(referenceRealCm > 0)) return null
  if (loopPoints.length < 2) return null
  if (!(turns >= 1)) return null

  const refPixels = distance(referencePoints[0], referencePoints[1])
  const loopPixels = distance(loopPoints[0], loopPoints[1])
  if (refPixels <= 0 || loopPixels <= 0) return null

  const pixelsPerCm = refPixels / referenceRealCm
  const loopDiameterCm = loopPixels / pixelsPerCm
  const loopCircumferenceCm = Math.PI * loopDiameterCm
  const lengthCm = turns * loopCircumferenceCm

  return {
    method: 'coil',
    length_cm: Math.round(lengthCm * 100) / 100,
    length_m: Math.round((lengthCm / 100) * 1000) / 1000,
    pixels_per_cm: pixelsPerCm,
    reference_real_cm: referenceRealCm,
    turns,
    loop_diameter_cm: Math.round(loopDiameterCm * 100) / 100,
    loop_circumference_cm: Math.round(loopCircumferenceCm * 100) / 100,
  }
}
