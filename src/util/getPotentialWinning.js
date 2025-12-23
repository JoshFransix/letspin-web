const PRECISION = 1000_000;
const taxFee = 10;
export default function getPotentialWinning(gameSize, betSize) {
  const totalBet = betSize * gameSize;
  return totalBet.toFixed(2);
}
