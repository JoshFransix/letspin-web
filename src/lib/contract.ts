import { parseAbi } from 'viem'
import { env } from './env'

export const letspin = {
  address: env.contractAddress,
  abi: parseAbi([
    'event PlayerJoined(uint256 indexed roomId, address indexed player, uint8 character, uint8 seat, string nickname)',
    'function join(uint8 size, uint8 character) payable returns (uint256)',
    'function leave(uint256 roomId)',
    'function refund(uint256 roomId)',
    'function claim()',
    'function credits(address account) view returns (uint256)',
    'function setNickname(string nickname)',
    'error InvalidCharacter()',
    'error RoomSizeUnavailable(uint8 size)',
    'error WrongBetAmount(uint256 expected)',
    'error AlreadyJoined()',
    'error NotInRoom()',
    'error RoomNotOpen()',
    'error RoomNotDrawing()',
    'error TooEarly(uint256 availableAt)',
    'error NothingToClaim()',
    'error TransferFailed()',
    'error InvalidNickname()',
    'error EnforcedPause()',
  ]),
} as const

const REVERT_MESSAGES: Record<string, string> = {
  AlreadyJoined: "You're already sitting in this room.",
  WrongBetAmount: 'The bet amount changed. Refresh and try again.',
  RoomSizeUnavailable: 'That room size is no longer available.',
  NotInRoom: "You're not sitting in this room.",
  RoomNotOpen: 'The room filled before your transaction landed, so the draw is already under way.',
  RoomNotDrawing: 'This draw has already finished.',
  TooEarly: 'Refunds open 24 hours after the room filled.',
  NothingToClaim: 'Nothing left to claim.',
  TransferFailed: "Your wallet didn't accept the ETH.",
  InvalidNickname: 'Nicknames are 1 to 24 characters.',
  EnforcedPause: 'The game is paused right now.',
}

export function describeTxError(error: unknown): string {
  const err = error as { name?: string; shortMessage?: string; walk?: (fn: (e: unknown) => boolean) => unknown }
  const revert = err.walk?.((e) => (e as { name?: string }).name === 'ContractFunctionRevertedError') as
    { data?: { errorName?: string } } | undefined
  const errorName = revert?.data?.errorName
  if (errorName && REVERT_MESSAGES[errorName]) return REVERT_MESSAGES[errorName]
  if (err.name === 'UserRejectedRequestError' || /reject|denied/i.test(err.shortMessage ?? '')) return 'Cancelled in your wallet.'
  if (/insufficient funds/i.test(err.shortMessage ?? '')) return 'Not enough Sepolia ETH for the bet plus gas.'
  return err.shortMessage ?? 'Something went wrong sending that transaction.'
}
