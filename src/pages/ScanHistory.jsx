import { useEffect, useState } from 'react'
import ScanCard from '../components/ScanCard.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Spinner from '../components/Spinner.jsx'
import { api } from '../api/client.js'
import { useToast } from '../context/ToastContext.jsx'

export default function ScanHistory() {
  const toast = useToast()
  const [scans, setScans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const res = await api.get('/api/scans')
      setScans(res.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Fetch the scan history once when the page mounts.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load()
  }, [])

  async function handleDelete(scan) {
    if (!window.confirm('Delete this scan? This cannot be undone.')) return
    setDeletingId(scan.id)
    try {
      await api.del(`/api/scans/${scan.id}`)
      setScans((list) => list.filter((s) => s.id !== scan.id))
      toast.success('Scan deleted.')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Scan History</h1>
          <p className="mt-1 text-sm text-slate-500">
            {scans.length > 0
              ? `${scans.length} saved ${scans.length === 1 ? 'scan' : 'scans'}.`
              : 'Your saved wire measurements appear here.'}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="mt-16 flex justify-center text-amber-600">
          <Spinner className="h-8 w-8" label="Loading scans…" />
        </div>
      ) : error ? (
        <div className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
          <p className="text-sm font-medium text-rose-700">{error}</p>
          <button
            type="button"
            onClick={load}
            className="mt-3 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
          >
            Try again
          </button>
        </div>
      ) : scans.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon="📭"
            title="No scans yet"
            message="Once you measure a wire, it will be saved here for future reference."
            actionTo="/scan"
            actionLabel="Scan your first wire"
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {scans.map((scan) => (
            <ScanCard
              key={scan.id}
              scan={scan}
              onDelete={handleDelete}
              deleting={deletingId === scan.id}
            />
          ))}
        </div>
      )}
    </div>
  )
}
