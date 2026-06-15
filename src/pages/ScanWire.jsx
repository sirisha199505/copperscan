import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ImageUploader from '../components/ImageUploader.jsx'
import ReferenceSelector from '../components/ReferenceSelector.jsx'
import CalibrationCanvas from '../components/CalibrationCanvas.jsx'
import ResultCard from '../components/ResultCard.jsx'
import Button from '../components/Button.jsx'
import { api } from '../api/client.js'
import { REFERENCES } from '../lib/references.js'
import { measure, measureCoil } from '../lib/measure.js'
import { useToast } from '../context/ToastContext.jsx'

export default function ScanWire() {
  const toast = useToast()
  const navigate = useNavigate()

  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')

  const [mode, setMode] = useState('trace') // 'trace' | 'coil'
  const [wireMode, setWireMode] = useState('straight') // 'straight' | 'curved' (trace only)
  const [reference, setReference] = useState(REFERENCES[0])
  const [sizeCm, setSizeCm] = useState(String(REFERENCES[0].sizeCm))

  const [referencePoints, setReferencePoints] = useState([])
  const [wirePoints, setWirePoints] = useState([]) // trace: path; coil: one loop (2 pts)
  const [turns, setTurns] = useState('10')

  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [coilHintDismissed, setCoilHintDismissed] = useState(false)

  useEffect(() => () => previewUrl && URL.revokeObjectURL(previewUrl), [previewUrl])

  const refSize = Number(sizeCm)
  const turnsNum = parseInt(turns, 10)
  const isCoil = mode === 'coil'

  // Live measurement, recomputed instantly from the tapped points.
  const result = useMemo(
    () =>
      isCoil
        ? measureCoil(referencePoints, wirePoints, refSize, turnsNum)
        : measure(referencePoints, wirePoints, refSize),
    [isCoil, referencePoints, wirePoints, refSize, turnsNum],
  )

  const step = referencePoints.length < 2 ? 'reference' : 'wire'

  function resetMarks() {
    setReferencePoints([])
    setWirePoints([])
    setSaved(false)
  }

  function switchMode(next) {
    if (next === mode) return
    setMode(next)
    setWirePoints([]) // the second point-set means different things per mode
    setSaved(false)
  }

  function switchWireMode(next) {
    if (next === wireMode) return
    setWireMode(next)
    setWirePoints([]) // straight (2 ends) vs curved (freehand) differ
    setSaved(false)
  }

  function handleSelect(selected) {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setFile(selected)
    setPreviewUrl(URL.createObjectURL(selected))
    resetMarks()
  }

  function handleReferenceChange(ref) {
    setReference(ref)
    setSizeCm(String(ref.sizeCm))
    setSaved(false)
  }

  function handleReferenceLine(pts) {
    setSaved(false)
    setReferencePoints(pts) // [start, end] of the drag
  }

  function handleWirePath(pts) {
    setSaved(false)
    setWirePoints(pts) // freehand stroke
  }

  function handleLoopLine(pts) {
    setSaved(false)
    setWirePoints(pts) // [start, end] across one loop
  }

  function clearWire() {
    setSaved(false)
    setWirePoints([])
  }

  function clearReference() {
    setSaved(false)
    setReferencePoints([])
    setWirePoints([])
  }

  async function handleSave() {
    if (!result) return
    setSaving(true)
    try {
      const up = await api.uploadImage(file)
      const body = {
        image_url: up.data.image_url,
        reference_type: reference.key,
        reference_real_cm: refSize,
        reference_points: referencePoints.map((p) => [p.x, p.y]),
      }
      if (isCoil) {
        body.method = 'coil'
        body.turns = turnsNum
        body.loop_points = wirePoints.map((p) => [p.x, p.y])
      } else {
        body.wire_points = wirePoints.map((p) => [p.x, p.y])
      }
      await api.post('/api/scans', body)
      setSaved(true)
      toast.success('Scan saved to history.')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setSaving(false)
    }
  }

  function startOver() {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setFile(null)
    setPreviewUrl('')
    resetMarks()
  }

  const wireInstruction = isCoil
    ? 'Drag a line across ONE loop of the coil — the dashed circle should match a single loop. Then set the number of turns below.'
    : wireMode === 'straight'
      ? 'Drag from one end of the wire to the other — it measures the straight-line distance.'
      : 'Drag along the wire following its curve. The full length updates live.'

  const INSTRUCTION = {
    reference: {
      color: 'violet',
      text: `Drag a line across the ${reference.label} (${reference.dimLabel}) — this sets the scale.`,
      badge: 'Step 1 · draw scale',
    },
    wire: {
      color: 'cyan',
      text: wireInstruction,
      badge: result ? 'Step 2 · drawn ✓' : 'Step 2 · draw the wire',
    },
  }[step]

  const banner = {
    violet: 'border-violet-200 bg-violet-50 text-violet-800',
    cyan: 'border-cyan-200 bg-cyan-50 text-cyan-800',
  }[INSTRUCTION.color]

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Scan Wire</h1>
          <p className="mt-1 text-sm text-slate-500">
            Set the scale with a reference, then measure the wire.
          </p>
        </div>
        {file && (
          <Button variant="primary" onClick={startOver}>
            New scan
          </Button>
        )}
      </div>

      {/* Mode toggle */}
      <div className="mt-4 inline-flex rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => switchMode('trace')}
          className={[
            'rounded-lg px-4 py-2 text-sm font-semibold transition',
            !isCoil ? 'bg-white text-amber-700 shadow' : 'text-slate-500 hover:text-slate-700',
          ].join(' ')}
        >
          Straight / curved wire
        </button>
        <button
          type="button"
          onClick={() => switchMode('coil')}
          className={[
            'rounded-lg px-4 py-2 text-sm font-semibold transition',
            isCoil ? 'bg-white text-amber-700 shadow' : 'text-slate-500 hover:text-slate-700',
          ].join(' ')}
        >
          Coiled wire (loops)
        </button>
      </div>
      <p className="mt-2 text-xs text-slate-400">
        {isCoil
          ? 'For wire wound in many loops: measure one loop and enter how many turns.'
          : 'For wire you can lay out: trace along it, following each bend.'}
      </p>

      {!file ? (
        <div className="mt-5">
          <ImageUploader onSelect={handleSelect} onError={(m) => toast.error(m)} />
        </div>
      ) : (
        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          {/* Left: image + guided instruction */}
          <div className="space-y-3">
            <div className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 ${banner}`}>
              <p className="text-sm font-medium">{INSTRUCTION.text}</p>
              <span className="shrink-0 rounded-full bg-white/70 px-2.5 py-1 text-xs font-semibold">
                {INSTRUCTION.badge}
              </span>
            </div>

            {!isCoil && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500">Wire shape:</span>
                <div className="inline-flex rounded-lg bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => switchWireMode('straight')}
                    className={[
                      'rounded-md px-3 py-1.5 text-xs font-semibold transition',
                      wireMode === 'straight' ? 'bg-white text-amber-700 shadow' : 'text-slate-500',
                    ].join(' ')}
                  >
                    Straight
                  </button>
                  <button
                    type="button"
                    onClick={() => switchWireMode('curved')}
                    className={[
                      'rounded-md px-3 py-1.5 text-xs font-semibold transition',
                      wireMode === 'curved' ? 'bg-white text-amber-700 shadow' : 'text-slate-500',
                    ].join(' ')}
                  >
                    Curved
                  </button>
                </div>
              </div>
            )}

            {!isCoil && !coilHintDismissed && (
              <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                <span aria-hidden className="mt-0.5">💡</span>
                <p className="flex-1">
                  Is your wire <strong>wound in loops</strong>? Trace mode only measures wire laid
                  out flat. For a coil,{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('coil')}
                    className="font-semibold text-amber-900 underline underline-offset-2 hover:text-amber-700"
                  >
                    switch to Coil mode
                  </button>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setCoilHintDismissed(true)}
                  className="text-amber-500 hover:text-amber-700"
                  aria-label="Dismiss hint"
                >
                  ✕
                </button>
              </div>
            )}

            <CalibrationCanvas
              src={previewUrl}
              referencePoints={referencePoints}
              wirePoints={wirePoints}
              loopMode={isCoil}
              straightWire={!isCoil && wireMode === 'straight'}
              step={step}
              onReferenceLine={handleReferenceLine}
              onWirePath={handleWirePath}
              onLoopLine={handleLoopLine}
            />

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                onClick={clearWire}
                disabled={wirePoints.length === 0}
                className="px-3 py-1.5 text-xs"
              >
                ↻ Redraw {isCoil ? 'loop' : 'wire'}
              </Button>
              <Button variant="secondary" onClick={clearReference} className="px-3 py-1.5 text-xs">
                Start over
              </Button>
              <span className="text-xs text-slate-400">
                <span className="text-violet-600">▬</span> scale line&nbsp;&nbsp;
                <span className="text-cyan-600">▬</span> {isCoil ? 'loop' : 'wire'}
              </span>
            </div>
          </div>

          {/* Right: reference + (turns) + live result */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <ReferenceSelector
                value={reference.key}
                onChange={handleReferenceChange}
                sizeCm={sizeCm}
                onSizeChange={setSizeCm}
              />

              {isCoil && (
                <label className="mt-4 block">
                  <span className="text-xs font-medium text-slate-600">Number of turns (loops) in the coil</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min="1"
                    step="1"
                    value={turns}
                    onChange={(e) => setTurns(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                  />
                </label>
              )}
            </div>

            {result ? (
              <div className="space-y-3">
                <ResultCard result={result} referenceType={reference.key} />
                <div className="flex flex-col gap-2 sm:flex-row">
                  {saved ? (
                    <>
                      <Button variant="secondary" onClick={() => navigate('/history')} className="flex-1">
                        View history
                      </Button>
                      <Button onClick={startOver} className="flex-1">
                        New scan
                      </Button>
                    </>
                  ) : (
                    <Button onClick={handleSave} loading={saving} className="flex-1">
                      💾 Save to history
                    </Button>
                  )}
                </div>
                {isCoil && (
                  <p className="text-xs text-slate-400">
                    Coil mode is an estimate — accuracy depends on an even loop size and the turn count.
                  </p>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-500">
                {step === 'reference'
                  ? 'Drag a line across your reference object to set the scale.'
                  : isCoil
                    ? 'Drag across one loop and enter the number of turns to see the length.'
                    : 'Drag along the wire to draw its path and see the length.'}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
