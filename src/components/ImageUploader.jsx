import { useRef, useState } from 'react'
import CameraCapture from './CameraCapture.jsx'
import { IconCamera } from './icons.jsx'

const MAX_BYTES = 10 * 1024 * 1024

export default function ImageUploader({ onSelect, onError }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [showCamera, setShowCamera] = useState(false)

  function handleFiles(fileList) {
    const file = fileList?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      onError?.('Please choose an image file.')
      return
    }
    if (file.size > MAX_BYTES) {
      onError?.('Image is too large. Maximum size is 10 MB.')
      return
    }
    onSelect(file)
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        handleFiles(e.dataTransfer.files)
      }}
      className={[
        'flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition',
        dragging ? 'border-amber-500 bg-amber-50' : 'border-slate-300 bg-slate-50',
      ].join(' ')}
    >
      <div className="mb-3 grid h-14 w-14 place-items-center rounded-full bg-amber-100 text-amber-700">
        <IconCamera className="h-7 w-7" />
      </div>
      <p className="text-base font-semibold text-slate-800">Upload a photo of your wire</p>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        Place the copper wire on a flat surface next to a known reference object, then upload or
        capture a clear photo.
      </p>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Choose image
        </button>
        <button
          type="button"
          onClick={() => setShowCamera(true)}
          className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-inset ring-slate-300 transition hover:bg-slate-50"
        >
          Use camera
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <p className="mt-4 text-xs text-slate-400">JPG, PNG or WEBP · up to 10 MB</p>

      {showCamera && (
        <CameraCapture
          onClose={() => setShowCamera(false)}
          onCapture={(file) => {
            setShowCamera(false)
            handleFiles([file])
          }}
        />
      )}
    </div>
  )
}
