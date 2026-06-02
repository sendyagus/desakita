import { type ReactNode } from 'react'

export default function LoginRequiredModal({
  open,
  title = 'Login diperlukan',
  message = 'Silakan login terlebih dahulu untuk melanjutkan.',
  confirmLabel = 'Login',
  cancelLabel = 'Batal',
  onConfirm,
  onClose,
  children,
}: {
  open: boolean
  title?: string
  message?: string
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => void
  onClose: () => void
  children?: ReactNode
}) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-5 bg-[#2d5f3f] text-white">
          <h2 className="text-lg font-bold">{title}</h2>
          <p className="text-sm text-white/90 mt-1">{message}</p>
        </div>
        <div className="px-6 py-5">{children}</div>
        <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-800 flex gap-2 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-[#2d5f3f] text-white hover:bg-[#234a32] font-medium"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

