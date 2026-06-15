import { useEffect, useRef, useState } from 'react'
import { IconCamera } from './icons.jsx'

// Live webcam capture using getUserMedia — works on desktop and mobile
// (unlike the file-input `capture` attribute, which only triggers on phones).
// Requires a secure context: HTTPS or localhost (dev is fine).
export default function CameraCapture({ onCapture, onClose }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [error, setError] = useState('')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function start() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setError('Camera is not supported in this browser.')
        return
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        })
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop())
          return
        }
        streamRef.current = stream
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          await videoRef.current.play().catch(() => {})
        }
        setReady(true)
      } catch (err) {
        if (err?.name === 'NotAllowedError') {
          setError('Camera permission was denied. Allow access, or choose an image instead.')
        } else if (err?.name === 'NotFoundError') {
          setError('No camera was found on this device. Choose an image instead.')
        } else {
          setError('Could not start the camera. Choose an image instead.')
        }
      }
    }

    start()
    return () => {
      cancelled = true
      streamRef.current?.getTracks().forEach((t) => t.stop())
    }
  }, [])

  function capture() {
    const video = videoRef.current
    if (!video || !video.videoWidth) return
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    canvas.getContext('2d').drawImage(video, 0, 0)
    canvas.toBlob(
      (blob) => {
        if (!blob) return
        const file = new File([blob], `capture_${Date.now()}.jpg`, { type: 'image/jpeg' })
        onCapture(file)
      },
      'image/jpeg',
      0.92,
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/90" role="dialog" aria-modal="true">
      <div className="flex items-center justify-between px-4 py-3 text-white">
        <span className="text-sm font-semibold">Take a photo</span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-white/90 hover:bg-white/10"
          aria-label="Close camera"
        >
          ✕ Close
        </button>
      </div>

      <div className="flex flex-1 items-center justify-center overflow-hidden p-4">
        {error ? (
          <div className="max-w-sm rounded-2xl bg-white p-6 text-center">
            <IconCamera className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-2 text-sm font-medium text-slate-700">{error}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700"
            >
              Close
            </button>
          </div>
        ) : (
          <video
            ref={videoRef}
            playsInline
            muted
            className="max-h-full max-w-full rounded-2xl bg-black"
          />
        )}
      </div>

      {!error && (
        <div className="flex items-center justify-center gap-4 px-4 py-6">
          <button
            type="button"
            onClick={capture}
            disabled={!ready}
            className="grid h-16 w-16 place-items-center rounded-full bg-white text-amber-600 shadow-lg ring-4 ring-white/40 transition hover:scale-105 disabled:opacity-50"
            aria-label="Capture photo"
          >
            <IconCamera className="h-7 w-7" />
          </button>
        </div>
      )}
    </div>
  )
}
