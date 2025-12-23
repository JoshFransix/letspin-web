import { ThirdwebSDK } from "@thirdweb-dev/sdk";
import abi from "../../constants/SpinTheWheelABI.json";
import getContractAddress from "../getContractAddress";

export default function getMyContact() {
  const sdk = new ThirdwebSDK("sepolia");
  return sdk.getContract(getContractAddress(), abi);
}
