import { useApp } from '../context/AppContext'

export default function Toast() {
  const { toast } = useApp()
  if (!toast) return null

  const tone =
    toast.type === 'error'
      ? 'border-rose-200 bg-rose-50 text-rose-800'
      : 'border-emerald-200 bg-emerald-50 text-emerald-800'

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 animate-fade-in sm:left-auto sm:right-6 sm:translate-x-0"
    >
      <div className={`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg ${tone}`}>
        <span aria-hidden="true" className="text-lg leading-none">
          {toast.type === 'error' ? '⚠️' : '✅'}
        </span>
        <p className="text-sm font-medium">{toast.message}</p>
      </div>
    </div>
  )
}
