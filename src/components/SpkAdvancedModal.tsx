import SpkFilterForm from './SpkFilterForm'

interface SpkAdvancedModalProps {
  open: boolean
  onClose: () => void
}

export default function SpkAdvancedModal({ open, onClose }: SpkAdvancedModalProps) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="spk-modal-title"
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center text-lg"
          aria-label="Tutup"
        >
          ×
        </button>
        <div className="p-6 pt-10">
          <SpkFilterForm variant="modal" onSuccess={onClose} />
        </div>
      </div>
    </div>
  )
}
