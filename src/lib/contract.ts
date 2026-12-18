import { parseAbi } from 'viem'
import { env } from './env'

export const spinTheWheel = {
  address: env.contractAddress,
  abi: parseAbi([
    'event PlayerJoined(uint256 indexed roomId, address indexed player, uint8 character, string nickname, uint8 currentPlayers, uint256 timestamp)',
    'function placeBet(uint8 roomSize, uint8 character) payable',
    'function setMyNickName(string nickname)',
    'error InvalidRoomSize()',
    'error InvalidCharacterId()',
    'error RoomFull()',
    'error AlreadyJoined()',
    'error InsufficientBet()',
    'error EmptyNickname()',
    'error EnforcedPause()',
  ]),
} as const

const REVERT_MESSAGES: Record<string, string> = {
  AlreadyJoined: "You're already sitting in this room.",
  RoomFull: 'That room just filled up. Try again for the next one.',
  InsufficientBet: 'The bet amount changed. Refresh and try again.',
  InvalidRoomSize: 'That room size is no longer available.',
  EmptyNickname: 'Pick a nickname first.',
  EnforcedPause: 'The game is paused right now.',
}

export function describeTxError(error: unknown): string {
  const err = error as { name?: string; shortMessage?: string; walk?: (fn: (e: unknown) => boolean) => unknown }
  const revert = err.walk?.((e) => (e as { name?: string }).name === 'ContractFunctionRevertedError') as
    | { data?: { errorName?: string } }
    | undefined
  const errorName = revert?.data?.errorName
  if (errorName && REVERT_MESSAGES[errorName]) return REVERT_MESSAGES[errorName]
  if (err.name === 'UserRejectedRequestError' || /reject|denied/i.test(err.shortMessage ?? '')) return 'Cancelled in your wallet.'
  if (/insufficient funds/i.test(err.shortMessage ?? '')) return "Not enough Sepolia ETH for the bet plus gas."
  return err.shortMessage ?? 'Something went wrong sending that transaction.'
}
