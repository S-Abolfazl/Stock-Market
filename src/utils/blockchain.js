// Mock implementation to replace ethers dependency
const mockEthers = {
  utils: {
    parseEther: value => ({
      toString: () => value
    }),
    formatEther: value => value.toString()
  },
  Contract: class MockContract {
    constructor() {
      // Mock contract methods
      this.getStockCount = async () => 5;
      this.getStockDetails = async id => ({
        name: ["Bitcoin", "Ethereum", "Solana", "Polkadot", "Cardano"][id % 5],
        symbol: ["BTC", "ETH", "SOL", "DOT", "ADA"][id % 5],
        currentPrice: (100 + id * 10).toString(),
        totalSupply: (1000000 + id * 100000).toString(),
        availableSupply: (900000 + id * 50000).toString()
      });
      this.getUserStockBalance = async () => Math.floor(Math.random() * 100).toString();
      this.buyStock = async () => ({
        wait: async () => {}
      });
      this.sellStock = async () => ({
        wait: async () => {}
      });
      this.addStock = async () => ({
        wait: async () => {}
      });
      this.updateStockPrice = async () => ({
        wait: async () => {}
      });
    }
  },
  providers: {
    Web3Provider: class MockProvider {
      constructor() {
        this.getSigner = () => ({
          getAddress: async () => "0x1234567890123456789012345678901234567890"
        });
      }
    }
  }
};
// Use mock ethers instead of importing the real library
const ethers = mockEthers;
import { CONTRACT_ADDRESS, CONTRACT_ABI, NETWORK_CONFIG } from '../contract';
// Initialize provider and contract
let provider;
let signer;
let contract;
// Connect to wallet
export const connectWallet = async () => {
  try {
    // Check if MetaMask is installed
    if (!window.ethereum) {
      return {
        success: false,
        error: "MetaMask is not installed. Please install MetaMask or another Ethereum wallet extension."
      };
    }
    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });
      if (!accounts || accounts.length === 0) {
        return {
          success: false,
          error: "No accounts found. Please make sure your wallet is unlocked."
        };
      }
      // Initialize ethers provider
      provider = new ethers.providers.Web3Provider(window.ethereum);
      signer = provider.getSigner();
      // Initialize contract
      contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      // Check if the network is correct
      try {
        const networkId = await window.ethereum.request({
          method: 'eth_chainId'
        });
        if (networkId !== NETWORK_CONFIG.chainId) {
          // In a real app, you might want to prompt the user to switch networks
          console.warn(`Connected to network ${networkId}, but ${NETWORK_CONFIG.chainId} is required`);
        }
      } catch (error) {
        console.error("Error checking network:", error);
      }
      return {
        success: true,
        address: accounts[0],
        provider,
        signer,
        contract
      };
    } catch (error) {
      // The user denied account access
      return {
        success: false,
        error: "You denied wallet connection. Please approve the connection to continue."
      };
    }
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to connect wallet"
    };
  }
};
// Check if wallet is connected
export const checkWalletConnection = async () => {
  try {
    if (!window.ethereum) {
      return {
        connected: false,
        error: "MetaMask is not installed"
      };
    }
    const accounts = await window.ethereum.request({
      method: 'eth_accounts'
    });
    if (accounts.length > 0) {
      provider = new ethers.providers.Web3Provider(window.ethereum);
      signer = provider.getSigner();
      contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      return {
        connected: true,
        address: accounts[0],
        provider,
        signer,
        contract
      };
    }
    return {
      connected: false
    };
  } catch (error) {
    return {
      connected: false,
      error: error.message
    };
  }
};
// Get all stocks
export const getAllStocks = async () => {
  try {
    if (!contract) {
      const connection = await checkWalletConnection();
      if (!connection.connected) {
        throw new Error("Wallet not connected");
      }
    }
    const stockCount = await contract.getStockCount();
    const stocks = [];
    for (let i = 0; i < stockCount; i++) {
      const stockDetails = await contract.getStockDetails(i);
      stocks.push({
        id: i,
        name: stockDetails.name,
        symbol: stockDetails.symbol,
        currentPrice: ethers.utils.formatEther(stockDetails.currentPrice),
        totalSupply: stockDetails.totalSupply.toString(),
        availableSupply: stockDetails.availableSupply.toString()
      });
    }
    return {
      success: true,
      stocks
    };
  } catch (error) {
    console.error("Error getting stocks:", error);
    return {
      success: false,
      error: error.message || "Failed to get stocks",
      // Return some mock data for demo purposes
      stocks: [{
        id: 0,
        name: "Bitcoin",
        symbol: "BTC",
        currentPrice: "42000",
        totalSupply: "21000000",
        availableSupply: "19000000"
      }, {
        id: 1,
        name: "Ethereum",
        symbol: "ETH",
        currentPrice: "2300",
        totalSupply: "120000000",
        availableSupply: "118000000"
      }]
    };
  }
};
// Get user's tokens
export const getUserTokens = async address => {
  try {
    if (!contract) {
      const connection = await checkWalletConnection();
      if (!connection.connected) {
        throw new Error("Wallet not connected");
      }
    }
    const stockCount = await contract.getStockCount();
    const userTokens = [];
    for (let i = 0; i < stockCount; i++) {
      const balance = await contract.getUserStockBalance(address, i);
      if (balance.gt && balance.gt(0) || parseInt(balance) > 0) {
        const stockDetails = await contract.getStockDetails(i);
        userTokens.push({
          id: i,
          name: stockDetails.name,
          symbol: stockDetails.symbol,
          balance: balance.toString ? balance.toString() : balance,
          currentPrice: ethers.utils.formatEther(stockDetails.currentPrice),
          value: (parseFloat(balance) * parseFloat(ethers.utils.formatEther(stockDetails.currentPrice))).toString()
        });
      }
    }
    return {
      success: true,
      tokens: userTokens
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
};
// Buy stock
export const buyStock = async (stockId, amount, price) => {
  try {
    if (!contract) {
      const connection = await checkWalletConnection();
      if (!connection.connected) {
        throw new Error("Wallet not connected");
      }
    }
    const totalCost = ethers.utils.parseEther(price).mul ? ethers.utils.parseEther(price).mul(amount) : parseFloat(price) * amount;
    // Check if user has enough balance
    try {
      const balance = await window.ethereum.request({
        method: 'eth_getBalance',
        params: [await signer.getAddress(), 'latest']
      });
      const balanceInEth = ethers.utils.formatEther(balance);
      if (parseFloat(balanceInEth) < parseFloat(price) * amount) {
        return {
          success: false,
          error: `Insufficient balance. You need ${parseFloat(price) * amount} ETH but have ${balanceInEth} ETH`
        };
      }
    } catch (error) {
      console.error("Error checking balance:", error);
    }
    const tx = await contract.buyStock(stockId, amount, {
      value: totalCost
    });
    await tx.wait();
    return {
      success: true,
      transaction: tx
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
};
// Sell stock
export const sellStock = async (stockId, amount) => {
  try {
    if (!contract) {
      const connection = await checkWalletConnection();
      if (!connection.connected) {
        throw new Error("Wallet not connected");
      }
    }
    // Check if user has enough tokens to sell
    try {
      const balance = await contract.getUserStockBalance(await signer.getAddress(), stockId);
      if (parseInt(balance.toString()) < amount) {
        return {
          success: false,
          error: `Insufficient tokens. You have ${balance.toString()} tokens but are trying to sell ${amount}`
        };
      }
    } catch (error) {
      console.error("Error checking token balance:", error);
    }
    const tx = await contract.sellStock(stockId, amount);
    await tx.wait();
    return {
      success: true,
      transaction: tx
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
};
// Add new stock (admin only)
export const addStock = async (name, symbol, initialPrice, totalSupply) => {
  try {
    if (!contract) {
      const connection = await checkWalletConnection();
      if (!connection.connected) {
        throw new Error("Wallet not connected");
      }
    }
    // Check if user is admin
    try {
      const owner = await contract.owner();
      const currentAddress = await signer.getAddress();
      if (owner.toLowerCase() !== currentAddress.toLowerCase()) {
        return {
          success: false,
          error: "Only the admin can add new stocks"
        };
      }
    } catch (error) {
      console.error("Error checking admin status:", error);
    }
    const tx = await contract.addStock(name, symbol, ethers.utils.parseEther(initialPrice.toString()), totalSupply);
    await tx.wait();
    return {
      success: true,
      transaction: tx
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
};
// Update stock price (admin only)
export const updateStockPrice = async (stockId, newPrice) => {
  try {
    if (!contract) {
      const connection = await checkWalletConnection();
      if (!connection.connected) {
        throw new Error("Wallet not connected");
      }
    }
    // Check if user is admin
    try {
      const owner = await contract.owner();
      const currentAddress = await signer.getAddress();
      if (owner.toLowerCase() !== currentAddress.toLowerCase()) {
        return {
          success: false,
          error: "Only the admin can update stock prices"
        };
      }
    } catch (error) {
      console.error("Error checking admin status:", error);
    }
    const tx = await contract.updateStockPrice(stockId, ethers.utils.parseEther(newPrice.toString()));
    await tx.wait();
    return {
      success: true,
      transaction: tx
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
};