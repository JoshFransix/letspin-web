import { useAccount } from 'wagmi'
import { useClaim, useCredits } from '../../hooks/useRoomActions'
import { eth } from '../../lib/format'
import { sfx } from '../fx'
import { PanelLayout } from '../panel'
import { PixelButton } from '../ui'

export function Claim() {
  const { isConnected } = useAccount()
  const { data: owed, refetch } = useCredits()
  const claim = useClaim(() => {
    sfx.coin()
    void refetch()
  })

  return (
    <PanelLayout title="Claim">
      <div className="flex flex-col items-center gap-3 py-4 text-center">
        {!isConnected ? (
          <p className="text-[13px] text-white uppercase">Connect your wallet to see what you're owed</p>
        ) : owed === undefined ? (
          <div className="bg-mint/10 h-16 w-full animate-pulse" />
        ) : owed === 0n ? (
          <p className="text-[13px] text-white uppercase">
            {claim.status === 'done' ? 'Claimed. It is in your wallet.' : 'Nothing waiting for you'}
          </p>
        ) : (
          <>
            <p className="text-amber text-[26px] font-bold">{eth(owed)} ETH</p>
            <p className="text-mint/80 text-[12px] leading-snug uppercase">
              Your wallet didn't take a payout or refund automatically, so it's held in the contract until you claim it.
            </p>
          </>
        )}
        {claim.error && <p className="text-pink text-[12px]">{claim.error}</p>}
      </div>
      <PixelButton
        tone="solid"
        size="lg"
        className="w-full"
        disabled={claim.busy || (isConnected && !owed)}
        onClick={() => void claim.execute()}
      >
        {claim.status === 'signing'
          ? 'Confirm in wallet'
          : claim.status === 'confirming'
            ? 'Claiming'
            : isConnected
              ? 'Claim'
              : 'Connect wallet'}
      </PixelButton>
    </PanelLayout>
  )
}
