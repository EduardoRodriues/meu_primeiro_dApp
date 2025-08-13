import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import DemoABI from "./Demo-ABI.json";
import "./App.css";

declare global {
  interface Window {
    ethereum?: {
      request: (...args: any[]) => Promise<any>;
    };
  }
}

function App() {
  const [message, setMessage] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    readMessage();
  }, []);

  async function readMessage() {
    if (!window.ethereum) {
      setMessage("Instale MetaMask!");
      setHasError(true);
      return;
    }

    try {
      await window.ethereum.request({ method: "eth_requestAccounts" });

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

      const demoContract = new ethers.Contract(
        contractAddress,
        DemoABI.abi,
        signer
      );

      const msg = await demoContract.sendMessage();

      setMessage(msg);
      setHasError(false);
    } catch (error: any) {
      setMessage("Nenhuma carteira conectada!");
      setHasError(true);
    }
  }

  return (
    <div className="App">
      {message === null ? (
        <div className="spinner"></div>
      ) : (
        <>
          <p>{message}</p>
          {hasError ? (
            <div className="error-circle">
              <div className="error-mark">✗</div>
            </div>
          ) : (
            <div className="checkmark-circle">
              <div className="checkmark">✓</div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
