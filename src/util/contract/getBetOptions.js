import { BigNumber, utils } from "ethers";
import getMyContract from "./getMyContract";
import { getItemNoExpired, setItemExpirable } from "../storageUtil";

const STORAGE_KEY = "bets";

export default async function getBetOptions() {
  const betOptionsStored = getItemNoExpired(STORAGE_KEY);
  if (betOptionsStored !== null) return betOptionsStored;

  const roomConfigs = await (await getMyContract()).call("getAllRoomConfigs");
  // Extract unique bet amounts from RoomConfig array
  const uniqueBets = [...new Set(roomConfigs.map(config => 
    parseFloat(utils.formatEther(config.betAmount))
  ))].sort((a, b) => a - b);
  
  setItemExpirable(STORAGE_KEY, uniqueBets);
  return uniqueBets;
}
