import { formatLength } from '../lib/format.js'
import { getReference } from '../lib/references.js'
import { ReferenceIcon } from './icons.jsx'

export default function ResultCard({ result, referenceType }) {
  if (!result) return null
  const len = formatLength(result.length_cm)
  const ref = getReference(referenceType)

  return (
    <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm">
      <p className="text-sm font-medium text-emerald-700">
        Estimated wire length
        {result.method === 'coil' && (
          <span className="ml-2 font-normal text-emerald-600">
            ({result.turns} turns × {result.loop_circumference_cm} cm/loop)
          </span>
        )}
      </p>
      <div className="mt-2 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/80 p-3 text-center ring-1 ring-inset ring-emerald-100">
          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">Metres</p>
          <p className="text-3xl font-extrabold tracking-tight text-emerald-900">{len.m}</p>
        </div>
        <div className="rounded-xl bg-white/80 p-3 text-center ring-1 ring-inset ring-emerald-100">
          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">Centimetres</p>
          <p className="text-3xl font-extrabold tracking-tight text-emerald-900">{len.cm}</p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
        <div className="rounded-lg bg-white/70 p-3 ring-1 ring-inset ring-emerald-100">
          <dt className="text-xs text-slate-500">Reference</dt>
          <dd className="flex items-center gap-1.5 font-semibold text-slate-800">
            <ReferenceIcon name={referenceType} className="h-4 w-4 text-amber-600" />
            {ref.label}
          </dd>
        </div>
        <div className="rounded-lg bg-white/70 p-3 ring-1 ring-inset ring-emerald-100">
          <dt className="text-xs text-slate-500">Reference size</dt>
          <dd className="font-semibold text-slate-800">{result.reference_real_cm} cm</dd>
        </div>
        <div className="rounded-lg bg-white/70 p-3 ring-1 ring-inset ring-emerald-100">
          <dt className="text-xs text-slate-500">Scale</dt>
          <dd className="font-semibold text-slate-800">
            {Number(result.pixels_per_cm).toFixed(1)} px/cm
          </dd>
        </div>
      </dl>
    </div>
  )
}
