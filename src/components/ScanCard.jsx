import { imageSrc } from '../api/client.js'
import { formatLength, formatDate } from '../lib/format.js'
import Spinner from './Spinner.jsx'

export default function ScanCard({ scan, onDelete, deleting }) {
  const len = formatLength(scan.length_cm ?? scan.estimated_length)

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="aspect-video w-full overflow-hidden bg-slate-100">
        <img
          src={imageSrc(scan.image_url)}
          alt={`Scan #${scan.id}`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-2xl font-extrabold text-slate-900">{len.cm}</span>
          <span className="text-sm font-semibold text-slate-500">{len.m}</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
            {scan.reference_label || scan.reference_type}
          </span>
        </div>
        <p className="mt-2 text-xs text-slate-400">{formatDate(scan.created_at)}</p>

        <button
          type="button"
          onClick={() => onDelete(scan)}
          disabled={deleting}
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 ring-1 ring-inset ring-rose-200 transition hover:bg-rose-50 disabled:opacity-50"
        >
          {deleting ? <Spinner className="h-4 w-4" /> : '🗑'} Delete
        </button>
      </div>
    </div>
  )
}
