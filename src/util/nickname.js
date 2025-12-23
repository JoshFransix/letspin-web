import getMyContract from "./contract/getMyContract";
import { getItemNoExpired, setItemExpirable } from "./storageUtil";

const STORAGE_KEY = "nickname";

export default async function getNickname() {
  const nicknameStored = getItemNoExpired(STORAGE_KEY);
  if (nicknameStored !== null) return nicknameStored;

  const name = await (await getMyContract()).call("getMyNickName");
  setItemExpirable(STORAGE_KEY, name);
  return name;
}
