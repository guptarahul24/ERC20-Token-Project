import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import tokenAbi from "./MyTokenABI.json";

export default function App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [address, setAddress] = useState(null);
  const [balance, setBalance] = useState("0");
  const [tokenAddress, setTokenAddress] = useState("");
  const [tokenInfo, setTokenInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");



  const TOKEN_ADDRESSES = {
    localhost: import.meta.env.VITE_CONTRACT_ADDRESS_LOCALHOST || "0x5FbDB2315678afecb367f032d93F642f64180aa3",
    sepolia: import.meta.env.VITE_CONTRACT_ADDRESS_SEPOLIA,
    goerli: import.meta.env.VITE_CONTRACT_ADDRESS_GOERLI,
    mainnet: import.meta.env.VITE_CONTRACT_ADDRESS_MAINNET,
  };


  const getTokenAddress = async () => {
    if (!window.ethereum) return null;
    try {
      const network = await window.ethereum.request({ method: 'eth_chainId' });
      const networkName = getNetworkName(network);

      // Check environment variable first
      const envAddress = TOKEN_ADDRESSES[networkName];
      if (envAddress && envAddress !== "0x0000000000000000000000000000000000000000") {
        return envAddress;
      }

      // Fallback to localhost deployment file
      if (networkName === 'localhost') {
        try {
          const response = await fetch('/deployment-address.json');
          if (response.ok) {
            const deploymentData = await response.json();
            return deploymentData.address;
          }
        } catch (e) {
          console.log('Deployment file not found, using fallback address');
        }
      }
      
      return TOKEN_ADDRESSES[networkName] || null;
    } catch (error) {
      console.error('Error getting token address:', error);
      return null;
    }
  };

  const getNetworkName = (chainId) => {
    const networks = {
      '0x1': 'mainnet',
      '0x3': 'ropsten',
      '0x4': 'rinkeby',
      '0x5': 'goerli',
      '0x2a': 'kovan',
      '0x38': 'bsc',
      '0x61': 'bsc-testnet',
      '0x89': 'polygon',
      '0x13881': 'polygon-mumbai',
      '0xa4b1': 'arbitrum',
      '0x66eeb': 'arbitrum-nova',
      '0xa': 'optimism',
      '0x1a4': 'optimism-goerli',
      '0x89c': 'matic'
    };
    return networks[chainId] || 'localhost';
  };

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    if (window.ethereum) {
      const prov = new ethers.BrowserProvider(window.ethereum);
      setProvider(prov);

      const addr = await getTokenAddress();
      if (addr) setTokenAddress(addr);
    }
  };

  async function connect() {
    if (!window.ethereum) {
      setError("Please install MetaMask to use this dApp!");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      await window.ethereum.request({ method: "eth_requestAccounts" });
      const prov = new ethers.BrowserProvider(window.ethereum);
      setProvider(prov);

      const s = await prov.getSigner();
      setSigner(s);

      const addr = await s.getAddress();
      setAddress(addr);

      await loadTokenInfo(prov);
      await loadBalance(prov, addr);
    } catch (error) {
      console.error("Connection error:", error);
      setError("Failed to connect wallet. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function loadTokenInfo(prov) {
    try {
      const currentTokenAddress = await getTokenAddress();
      if (!currentTokenAddress || currentTokenAddress === "0x0000000000000000000000000000000000000000") {
        setError("Token contract not deployed or address not configured.");
        return;
      }

      const contract = new ethers.Contract(currentTokenAddress, tokenAbi, prov);

      const [name, symbol, decimals, totalSupply] = await Promise.all([
        contract.name(),
        contract.symbol(),
        contract.decimals(),
        contract.totalSupply()
      ]);

      setTokenInfo({
        name,
        symbol,
        decimals: Number(decimals),
        totalSupply: ethers.formatUnits(totalSupply, decimals)
      });

    } catch (error) {
      console.error("Error loading token info:", error);
      setError("Failed to load token information.");
    }
  }

  async function loadBalance(prov, addr) {
    try {
      const currentTokenAddress = await getTokenAddress();
      if (!currentTokenAddress) return;

      const contract = new ethers.Contract(currentTokenAddress, tokenAbi, prov);
      const bal = await contract.balanceOf(addr);

      const decimals = tokenInfo?.decimals || 18;
      setBalance(ethers.formatUnits(bal, decimals));

    } catch (error) {
      console.error("Error loading balance:", error);
      setError("Failed to load token balance.");
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] p-6">

      {/* Main Card */}
      <div className="w-full max-w-lg bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 text-center animate-fadeIn">

        <h1 className="text-5xl font-extrabold text-white drop-shadow-lg mb-4 tracking-wide">
          MyToken dApp
        </h1>

        <p className="text-gray-300 mb-8 text-sm">
          Connect your wallet to manage & view your token balance.
        </p>

        {error && (
          <div className="mb-4 p-4 bg-red-600/30 border border-red-400/50 rounded-xl text-red-200 text-sm animate-pulse">
            {error}
          </div>
        )}

        {/* Connect Button */}
        <button
          onClick={connect}
          disabled={isLoading}
          className="
            w-full py-3 mb-8 
            text-white font-semibold rounded-xl 
            bg-gradient-to-r from-indigo-500 to-purple-600 
            hover:opacity-90 active:scale-95 
            transition-all duration-200 shadow-lg
            disabled:bg-gray-600 disabled:cursor-not-allowed
          "
        >
          {isLoading ? "Connecting..." : (address ? "Wallet Connected" : "Connect Wallet")}
        </button>

        {tokenInfo && (
          <div className="p-6 mb-6 rounded-2xl bg-black/30 border border-gray-600 backdrop-blur-md text-left shadow-lg">
            <p className="text-gray-400 text-sm mb-2">Token Info</p>

            <div className="space-y-2">
              <p className="text-white font-semibold text-lg">
                {tokenInfo.name} <span className="text-indigo-300">({tokenInfo.symbol})</span>
              </p>

              <p className="text-gray-300 text-sm">
                Total Supply: <span className="text-green-300 font-medium">{tokenInfo.totalSupply}</span> {tokenInfo.symbol}
              </p>

              <p className="text-gray-500 text-xs mt-2 break-all">
                Contract: {tokenAddress}
              </p>
            </div>
          </div>
        )}

        {address && (
          <div className="space-y-6">

            {/* Address */}
            <div className="p-5 rounded-2xl bg-black/30 border border-gray-600 backdrop-blur-md shadow-lg text-left">
              <p className="text-gray-400 text-sm mb-1">Wallet Address</p>
              <p className="text-indigo-300 break-all font-mono text-sm">{address}</p>
            </div>

            {/* Balance */}
            <div className="p-5 rounded-2xl bg-black/30 border border-gray-600 backdrop-blur-md shadow-lg text-left">
              <p className="text-gray-400 text-sm mb-1">Token Balance</p>
              <p className="text-green-400 text-3xl font-bold tracking-wider">
                {balance} {tokenInfo?.symbol}
              </p>
            </div>

            <div className="text-xs text-gray-500">
              Network: {getNetworkName(window.ethereum.chainId)}
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
