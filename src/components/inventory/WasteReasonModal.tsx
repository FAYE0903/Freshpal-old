import type { WasteReason } from '../../types'
import { WASTE_REASON_LABELS } from '../../types'
import Modal from '../ui/Modal'

interface WasteReasonModalProps {
  open: boolean
  itemName: string
  onClose: () => void
  onSelect: (reason: WasteReason) => void
}

const reasons: WasteReason[] = ['expired', 'spoiled', 'leftover']

export default function WasteReasonModal({
  open,
  itemName,
  onClose,
  onSelect,
}: WasteReasonModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Mark as waste">
      <p className="mb-4 text-sm text-gray-600">
        Why are you discarding <span className="font-medium text-gray-900">{itemName}</span>?
        This will be included in this week&apos;s report:
      </p>
      <div className="flex flex-col gap-2">
        {reasons.map((reason) => (
          <button
            key={reason}
            type="button"
            onClick={() => {
              onSelect(reason)
              onClose()
            }}
            className="rounded-xl border border-gray-200 px-4 py-3 text-left text-sm font-medium text-gray-800 transition-colors hover:border-fresh-300 hover:bg-fresh-50"
          >
            {WASTE_REASON_LABELS[reason]}
          </button>
        ))}
      </div>
    </Modal>
  )
}
