import { AnimatePresence, motion } from 'motion/react'
import { useClaim, useCredits } from '../hooks/useRoomActions'
import { eth } from '../lib/format'
import { Button } from './ui/Button'

export function ClaimBanner() {
  const { data: owed, refetch } = useCredits()
  const { execute, busy, status, error } = useClaim(() => void refetch())
  const visible = owed !== undefined && owed > 0n && status !== 'done'

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="border-mint/25 bg-mint/[0.07] mb-6 flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center">
            <p className="flex-1 text-sm leading-relaxed">
              <span className="tabular text-mint font-mono font-medium">{eth(owed)} ETH</span> is waiting for you. Your wallet didn't take a
              payout or refund automatically, so it's held in the contract until you claim it.
              {error && <span className="mt-1 block text-[#ff8a8a]">{error}</span>}
            </p>
            <Button size="sm" onClick={() => void execute()} disabled={busy}>
              {status === 'signing' ? 'Confirm in wallet' : status === 'confirming' ? 'Claiming' : 'Claim'}
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
