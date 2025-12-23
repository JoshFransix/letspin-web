const DECIMAL = 100;

export default function getWinningChance(gameSize) {
  return Math.round((100 / gameSize) * DECIMAL) / DECIMAL;
}
