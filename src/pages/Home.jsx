import { Link } from 'react-router-dom'
import { IconWire, IconCamera, IconRuler, IconCoin } from '../components/icons.jsx'

const STEPS = [
  {
    n: 1,
    Icon: IconCamera,
    title: 'Add a photo',
    text: 'Upload or capture a top-down photo of the wire with a ₹10 coin beside it.',
  },
  {
    n: 2,
    Icon: IconCoin,
    title: 'Draw across the coin',
    text: 'Drag a line across the coin — its known 2.7 cm size sets the photo’s scale.',
  },
  {
    n: 3,
    Icon: IconWire,
    title: 'Draw along the wire',
    text: 'Drag to trace the wire (or one loop, for coils). The length updates live.',
  },
  {
    n: 4,
    Icon: IconRuler,
    title: 'Get the length',
    text: 'Read the estimate in metres and centimetres, then save it to your history.',
  },
]

const STATS = [
  { value: 'cm + m', label: 'Dual units' },
  { value: '₹10', label: 'Coin reference' },
  { value: 'No app', label: 'Works in browser' },
  { value: '∞', label: 'Saved scans' },
]

function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* floating "measured" badge */}
      <div className="absolute -right-3 -top-3 z-10 flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
        <span aria-hidden>✓</span> Measured
      </div>

      {/* product image */}
      <div className="overflow-hidden rounded-3xl bg-slate-900 p-2 shadow-2xl ring-1 ring-black/5">
        <img
          src="/copper.png"
          alt="Copper wire traced against a ₹10 coin reference on the CopperScan grid"
          className="w-full rounded-2xl"
          loading="eager"
        />
      </div>

      {/* floating length chip */}
      <div className="absolute -bottom-4 -left-3 z-10 rounded-2xl border border-emerald-100 bg-white px-4 py-2 shadow-lg">
        <p className="text-[10px] font-medium uppercase tracking-wide text-emerald-600">
          Estimated length
        </p>
        <p className="text-lg font-extrabold leading-tight text-slate-900">
          1.27 m <span className="text-xs font-bold text-slate-400">· 127.4 cm</span>
        </p>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="space-y-14">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 via-orange-600 to-amber-800 px-6 py-12 text-white shadow-xl sm:px-10 sm:py-16">
        {/* decorative glows */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-orange-900/30 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide ring-1 ring-inset ring-white/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Copper wire estimator
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
              Measure waste copper wire from a single photo.
            </h1>
            <p className="mt-5 max-w-xl text-base text-amber-50/90 sm:text-lg">
              Snap a picture of your wire beside a ₹10 coin and CopperScan uses the coin's known
              size to estimate the wire's length in centimetres and metres.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/scan"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-amber-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-50"
              >
                Scan a wire <span aria-hidden>→</span>
              </Link>
              <Link
                to="/history"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/30 transition hover:bg-white/20"
              >
                View scan history
              </Link>
            </div>
          </div>

          <HeroPreview />
        </div>

        {/* stat strip */}
        <div className="relative mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-inset ring-white/20 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-white/5 px-4 py-4 text-center backdrop-blur">
              <p className="text-xl font-extrabold">{s.value}</p>
              <p className="text-xs text-amber-50/80">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">How it works</h2>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Four simple steps from photo to measurement.
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-amber-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-100 text-amber-700">
                  <s.Icon className="h-6 w-6" />
                </span>
                <span className="text-3xl font-black text-slate-100 transition group-hover:text-amber-100">
                  {s.n}
                </span>
              </div>
              <h3 className="mt-4 font-semibold text-slate-800">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reference object */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-amber-50 text-amber-600 ring-1 ring-amber-100">
            <IconCoin className="h-10 w-10" />
          </span>
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Reference object: ₹10 Coin
            </h2>
            <p className="mt-1 max-w-xl text-sm text-slate-500">
              Keep a ₹10 coin in the photo next to your wire. Its known diameter
              (<span className="font-semibold text-amber-600">2.7 cm</span>) sets the scale so the
              wire's length can be calculated. Place the coin flat, on the same surface as the wire.
            </p>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="rounded-3xl bg-slate-900 px-6 py-10 text-center shadow-lg sm:px-10">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to measure your wire?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
          No installation, no special equipment — just your phone camera and a reference object.
        </p>
        <Link
          to="/scan"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-400"
        >
          Start scanning <span aria-hidden>→</span>
        </Link>
      </section>
    </div>
  )
}
