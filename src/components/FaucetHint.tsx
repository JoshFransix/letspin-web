export function FaucetHint() {
  return (
    <div className="border-amber/25 bg-amber/[0.07] rounded-2xl border p-4 text-sm leading-relaxed text-amber-100/90">
      You need a little Sepolia ETH to play. It's free test money, grab some from the{' '}
      <a
        className="text-amber font-medium underline-offset-4 hover:underline"
        href="https://sepolia-faucet.pk910.de"
        target="_blank"
        rel="noreferrer"
      >
        PoW faucet
      </a>{' '}
      or{' '}
      <a
        className="text-amber font-medium underline-offset-4 hover:underline"
        href="https://cloud.google.com/application/web3/faucet/ethereum/sepolia"
        target="_blank"
        rel="noreferrer"
      >
        Google's faucet
      </a>
      .
    </div>
  )
}
