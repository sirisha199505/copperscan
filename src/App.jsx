import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import ScanWire from './pages/ScanWire.jsx'
import ScanHistory from './pages/ScanHistory.jsx'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/scan" element={<ScanWire />} />
          <Route path="/history" element={<ScanHistory />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <span className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-gradient-to-br from-amber-500 to-orange-700">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="6.5" stroke="white" strokeWidth="2.4" />
                <line x1="15" y1="15" x2="20.5" y2="20.5" stroke="white" strokeWidth="2.8" strokeLinecap="round" />
              </svg>
            </span>
            CopperScan — estimate copper wire length from a photo
          </span>
          {/* <span>Built with React · Tailwind · Roda · PostgreSQL</span> */}
        </div>
      </footer>
    </div>
  )
}
