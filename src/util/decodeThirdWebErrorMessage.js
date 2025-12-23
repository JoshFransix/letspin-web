export default function decodeThirdWebErrorMessage({ message }) {
  if (message.includes("SimpleGame__GameIsInPause"))
    return "Now the game is in pause return later";

  if (message.includes("SimpleGame__BetAmoutNotAllowed"))
    return "The bet selected is not allowed";
  if (message.includes("SimpleGame__RoomSizeNotAllowed"))
    return "The room size selected is not allowed";

  if (message.includes("user rejected transaction"))
    return "user rejected transaction";

  return "Something went wrong please try again later";
}
