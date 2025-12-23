import { BigNumber } from "ethers";
import getMyContract from "./getMyContract";
import { getItemNoExpired, setItemExpirable } from "../storageUtil";

const STORAGE_KEY = "gameSize";

export default async function getGameSizeOptions() {
  const gamesOptionStored = getItemNoExpired(STORAGE_KEY);
  if (gamesOptionStored !== null) return gamesOptionStored;

  const roomConfigs = await (await getMyContract()).call("getAllRoomConfigs");
  // Extract unique room sizes from RoomConfig array
  const uniqueSizes = [...new Set(roomConfigs.map(config => 
    config.roomSize
  ))].sort((a, b) => a - b);
  
  setItemExpirable(STORAGE_KEY, uniqueSizes);
  return uniqueSizes;
}
