import React, { useState } from "react";
import { ConnectWallet, useAddress } from "@thirdweb-dev/react";
import ConnectButton from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.1. UM Connect Button/4.2.1_UM_Connect_button_static.png";
import ConnectButtonSelect from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.1. UM Connect Button/4.2.1_UM_Connect_button_select.png";
import ConnectButtonPush from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.1. UM Connect Button/4.2.1_UM_Connect_button_push.png";

const WalletConnect = () => {
  const address = useAddress();
  const [walletImage, setWalletImage] = useState(ConnectButton);
  const [error, setError] = useState(null);

  const handleError = (err) => {
    console.error("Wallet connection error:", err);
    setError(err?.message || "Failed to connect wallet");
  };

  return (
    <div className="cursor-pointer scale-[85%] mx-auto top-[23px] left-[20px] w-[300px] absolute lgmd:left-[7%] lgsm:scale-[80%] lgsm:left-[2%]">
      <ConnectWallet
        style={{ width: "100%" }}
        btnTitle="Connect Wallet"
        className="text-primary bg-secondary border border-primary"
        modalSize="compact"
        welcomeScreen={{
          title: "Connect Your Wallet",
          subtitle: "Choose a wallet to connect to Spin The Wheel",
        }}
        onError={handleError}
      />
      {error && (
        <div className="text-red-500 text-xs mt-1" title={error}>
          Connection failed. Please try again.
        </div>
      )}
    </div>
  );
};

export default WalletConnect;
