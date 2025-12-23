import "react-app-polyfill/ie9";
import "react-app-polyfill/stable";
import React from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";
import App from "./App";
import { BrowserRouter as Router } from "react-router-dom";
import { ThirdwebProvider, metamaskWallet } from "@thirdweb-dev/react";
import { Sepolia } from "@thirdweb-dev/chains";

const root = ReactDOM.createRoot(document.getElementById("root"));

// 1. Game loading (game loaded for Josh, but did not load for Fransix)
// 2. "This is YOU" is wrong
// 3. When few players a playing - they see different sets of characters
// 4. Game animation starts too late - it should start as soon as the room is filled
// 5. The winner is always on the same spot. In 2 players session - on the right column. In 3 players session on the top column. Fix for all rooms (2,3,5,10)
// 6. The wheel does not land on the winner
// 7. TV image is off the TV

root.render(
  <React.StrictMode>
    <ThirdwebProvider
      activeChain={Sepolia}
      supportedWallets={[metamaskWallet()]}
      autoConnect={true}
      clientId={
        process.env.REACT_APP_THIRDWEB_CLIENT_ID ||
        "5cecd03b5b2d4802a7f4cb1c4a7aef9d"
      }
      dAppMeta={{
        name: "Spin The Wheel",
        description: "Spin The Wheel Game",
        logoUrl: "https://example.com/logo.png",
        url:
          typeof window !== "undefined"
            ? window.location.origin
            : "https://example.com",
        isDarkMode: true,
      }}
    >
      <Router>
        <App />
      </Router>
    </ThirdwebProvider>
  </React.StrictMode>
);
