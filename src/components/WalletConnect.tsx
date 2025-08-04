import React, { useEffect, useState } from 'react';
import { WalletIcon, AlertCircleIcon, RefreshCwIcon, ExternalLinkIcon } from 'lucide-react';
import { connectWallet, checkWalletConnection } from '../utils/blockchain';
interface WalletConnectProps {
  onConnect?: (address: string) => void;
}
export const WalletConnect = ({
  onConnect
}: WalletConnectProps) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [error, setError] = useState('');
  const [network, setNetwork] = useState('');
  const [balance, setBalance] = useState('');
  useEffect(() => {
    const checkConnection = async () => {
      const connection = await checkWalletConnection();
      if (connection.connected) {
        setWalletAddress(connection.address);
        // In a real implementation, these would come from the blockchain
        setNetwork('Ethereum Mainnet');
        setBalance('2.5432 ETH');
        if (onConnect) {
          onConnect(connection.address);
        }
      }
    };
    checkConnection();
    // Listen for account changes
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', accounts => {
        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
          if (onConnect) {
            onConnect(accounts[0]);
          }
        } else {
          setWalletAddress('');
        }
      });
      // Listen for chain changes
      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }
    return () => {
      // Clean up listeners
      if (window.ethereum) {
        window.ethereum.removeAllListeners('accountsChanged');
        window.ethereum.removeAllListeners('chainChanged');
      }
    };
  }, [onConnect]);
  const handleConnectWallet = async () => {
    setIsConnecting(true);
    setError('');
    try {
      const result = await connectWallet();
      if (result.success) {
        setWalletAddress(result.address);
        // In a real implementation, these would come from the blockchain
        setNetwork('Ethereum Mainnet');
        setBalance('2.5432 ETH');
        if (onConnect) {
          onConnect(result.address);
        }
      } else {
        setError(result.error || 'Failed to connect wallet');
      }
    } catch (error) {
      setError(error.message || 'An unexpected error occurred');
    } finally {
      setIsConnecting(false);
    }
  };
  const handleDisconnect = () => {
    // In a real app with MetaMask, you can't programmatically disconnect
    // But you can clear the local state
    setWalletAddress('');
    setNetwork('');
    setBalance('');
  };
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };
  return <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold mb-4">Wallet Connection</h3>
      {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md flex items-start">
          <AlertCircleIcon className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Connection Error</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>}
      {walletAddress ? <div className="bg-gray-100 rounded-md p-4">
          <div className="flex items-center">
            <WalletIcon className="h-6 w-6 text-blue-600 mr-2" />
            <div>
              <p className="text-sm text-gray-600">Connected Wallet</p>
              <p className="font-medium">{formatAddress(walletAddress)}</p>
            </div>
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Network:</span>
              <span className="font-medium">{network}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Balance:</span>
              <span className="font-medium">{balance}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Full Address:</span>
              <span className="font-medium text-xs truncate max-w-[180px]">
                {walletAddress}
              </span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-gray-200 flex justify-between">
            <button onClick={() => window.open(`https://etherscan.io/address/${walletAddress}`, '_blank')} className="text-sm text-blue-600 hover:text-blue-800 flex items-center">
              View on Etherscan
              <ExternalLinkIcon className="h-3 w-3 ml-1" />
            </button>
            <button onClick={handleDisconnect} className="text-sm text-red-600 hover:text-red-800">
              Disconnect
            </button>
          </div>
        </div> : <div className="text-center">
          <WalletIcon className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600 mb-4">
            Connect your wallet to start trading stocks on the blockchain
          </p>
          <button onClick={handleConnectWallet} disabled={isConnecting} className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center">
            {isConnecting ? <>
                <RefreshCwIcon className="animate-spin h-4 w-4 mr-2" />
                Connecting...
              </> : 'Connect Wallet'}
          </button>
          <p className="mt-3 text-xs text-gray-500">
            Make sure you have MetaMask installed and unlocked
          </p>
        </div>}
    </div>;
};