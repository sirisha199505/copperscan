import { getReference } from '../lib/references.js'
import { ReferenceIcon } from './icons.jsx'

export default function ReferenceSelector({ value, sizeCm, onSizeChange }) {
  const ref = getReference(value)

  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-800">1. Reference object</h3>
      <p className="mt-0.5 text-xs text-slate-500">Its known size sets the scale of the photo.</p>

      <div className="mt-3 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <ReferenceIcon name={ref.key} className="h-8 w-8 text-amber-600" />
        <div>
          <p className="text-sm font-semibold text-slate-800">{ref.label}</p>
          <p className="text-xs text-slate-500">Place it flat in the photo, next to the wire.</p>
        </div>
      </div>

      <label className="mt-4 block">
        <span className="text-xs font-medium text-slate-600">
          Coin {ref.dimLabel} in cm (default 2.7)
        </span>
        <input
          type="number"
          inputMode="decimal"
          min="0.1"
          step="0.1"
          value={sizeCm}
          onChange={(e) => onSizeChange(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
        />
      </label>
    </div>
  )
}
