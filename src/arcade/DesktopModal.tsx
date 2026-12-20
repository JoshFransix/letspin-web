import { motion } from 'motion/react'
import { useEffect, type ReactNode } from 'react'
import { Panel } from './ui'

export function DesktopModal({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div className="fixed inset-0 z-40 grid place-items-center p-6" initial="closed" animate="open" exit="closed">
      <motion.div
        className="absolute inset-0 bg-[#05030b]/60 backdrop-blur-[3px]"
        variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        className="font-pixel relative w-full max-w-[620px] text-white"
        variants={{
          closed: { scaleY: 0.02, scaleX: 0.7, opacity: 0, filter: 'brightness(3)' },
          open: { scaleY: 1, scaleX: 1, opacity: 1, filter: 'brightness(1)' },
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      >
        <Panel thickness={12} className="bg-[#0a0812]/95 shadow-[0_0_60px_rgb(60_240_138/0.18)]">
          <div className="max-h-[78vh]">{children}</div>
        </Panel>
      </motion.div>
    </motion.div>
  )
}
