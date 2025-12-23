import getMyContact from "./contract/getMyContract";

export function getRandomCaracterId() {
  const random = Math.random();
  // from 0 to 9
  const scaled = random * 10;
  return Math.floor(scaled);
}

/**
 * Return the caracter of the room
 * @param {number} roomId id of the room
 * @returns {Promise<{[string]: number}>} key-value address-caracter
 */
export async function getCaractersInTheRoom(roomId) {
  const playersData = await (
    await getMyContact()
  ).call("getCaracterInRoom", [roomId]);

  if (!playersData || playersData.length === 0) {
    return [];
  }

  const caractersInTheRoom = [];
  for (let i = 0; i < playersData.length; i++) {
    caractersInTheRoom.push({
      address: playersData[i].wallet,
      characterId: Number(playersData[i].character),
    });
  }

  return caractersInTheRoom;
}
