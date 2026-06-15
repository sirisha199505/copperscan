import { Link } from 'react-router-dom'

export default function EmptyState({ icon = '📭', title, message, actionTo, actionLabel }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <div className="mb-3 grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-3xl">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
      {message && <p className="mt-1 max-w-sm text-sm text-slate-500">{message}</p>}
      {actionTo && (
        <Link
          to={actionTo}
          className="mt-5 rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  )
}
