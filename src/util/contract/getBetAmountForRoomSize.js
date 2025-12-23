import getMyContract from "./getMyContract";
import { utils } from "ethers";

/**
 * Get the required bet amount for a specific room size from the contract
 * @param {number} roomSize - The room size (2, 3, 5, or 10)
 * @returns {Promise<number>} The bet amount in ETH
 */
export default async function getBetAmountForRoomSize(roomSize) {
  try {
    const roomConfigs = await (await getMyContract()).call("getAllRoomConfigs");
    
    // Find the config matching the room size
    const config = roomConfigs.find(c => c.roomSize === roomSize && c.isActive);
    
    if (!config) {
      throw new Error(`No active config found for room size ${roomSize}`);
    }
    
    // Convert betAmount from wei to ETH
    return parseFloat(utils.formatEther(config.betAmount));
  } catch (error) {
    console.error(`Error fetching bet amount for room size ${roomSize}:`, error);
    throw error;
  }
}
