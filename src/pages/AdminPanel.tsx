import React, { useEffect, useState } from 'react';
import { RotateCcw } from "lucide-react"; 
import { Layout } from '../components/Layout/Layout';
import { WalletConnect } from '../components/WalletConnect';
// @ts-ignore
import { getOwner, getStockSymbols, getStockInfo, getStockPrice, 
  getUserOwnedStocks, addStock, getAdminTransactions } from '../contract.js';
import { updateStockPrice } from '../utils/blockchain';
import {
  ShieldIcon, AlertCircleIcon, CheckCircleIcon, UserIcon, DollarSignIcon, SettingsIcon,
  DatabaseIcon, CopyIcon, RefreshCcw as RefreshIcon, Plus
} from 'lucide-react';

export const AdminPanel = () => {
  const [walletAddress, setWalletAddress] = useState<string>('');
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [stocks, setStocks] = useState<any[]>([]);
  const [editingStock, setEditingStock] = useState<string | null>(null);
  const [newPrice, setNewPrice] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'stocks' | 'settings'>('stocks');
  const [copySuccess, setCopySuccess] = useState<string>('');
  const [ownerAddress, setOwnerAddress] = useState<string>('');
  const [stockPrices, setStockPrices] = useState({});
  const [ownedStocks, setOwnedStocks] = useState([]);
  const [newStock, setNewStock] = useState({ name: '', symbol: '' });
  const [isAdding, setIsAdding] = useState(false);
  const [adminTxs, setAdminTxs] = useState([]);

  // گرفتن owner address
  useEffect(() => {
    const fetchOwner = async () => {
      try {
        const owner = await getOwner();
        setOwnerAddress(owner);
      } catch (err) {
        console.error('Failed to fetch owner:', err);
      }
    };
    fetchOwner();
  }, []);

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const symbols = await getStockSymbols();
        const stocksData = await Promise.all(
          symbols.map(async (symbol: string) => {
            const info = await getStockInfo(symbol);
            return {
              ...info,
              createdByAdmin: true
            };
          })
        );
        setStocks(stocksData);
      } catch (err) {
        console.error('Error loading stocks:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStocks();
  }, []);

  useEffect(() => {
    const fetchPrices = async () => {
      const prices = {};
  
      for (const stock of stocks) {
        const symbol = stock[0];
        try {
          const { formatted } = await getStockPrice(symbol);
          prices[symbol] = formatted;
        } catch (err) {
          prices[symbol] = 'N/A';
        }
      }
  
      setStockPrices(prices);
    };
  
    if (stocks.length > 0) {
      fetchPrices();
    }
  }, [stocks]);

  useEffect(() => {
    const fetchOwnedStocks = async () => {
      try {
        const theStocks = await getUserOwnedStocks();
        setOwnedStocks(theStocks);
      } catch (err) {
        console.error("Failed to fetch user owned stocks:", err);
      }
    };
    fetchOwnedStocks();
  }, []);

  useEffect(() => {
    const fetch = async () => {
      const txs = await getAdminTransactions();
      setAdminTxs(txs);
    };
    if (ownerAddress) fetch();
  }, [ownerAddress]);  
  
  const handleAddStock = async () => {
    try {
      setIsAdding(true);
      await addStock(newStock.symbol, newStock.name);
      alert('Stock added successfully!');
      setNewStock({ name: '', symbol: '' });
      // Refresh stock list
      const symbols = await getStockSymbols();
      const stocksData = await Promise.all(
        symbols.map(async (symbol: string) => {
          const info = await getStockInfo(symbol);
          return { ...info };
        })
      );
      setStocks(stocksData);
    } catch (err) {
      console.error('Failed to add stock:', err);
      alert('Error adding stock');
    } finally {
      setIsAdding(false);
    }
  };

  const handleWalletConnect = (address: string) => {
    setWalletAddress(address);
    setIsAdmin(true);
  };
  const copyToClipboard = text => {
    navigator.clipboard.writeText(text).then(() => {
      setCopySuccess(`Copied!`);
      setTimeout(() => setCopySuccess(''), 2000);
    }, err => {
      console.error('Could not copy text: ', err);
    });
  };
  const mockTransactions = [{
    id: 1,
    type: 'buy',
    user: '0x1234567890123456789012345678901234567890',
    stock: 'BTC',
    amount: 10,
    price: 178.72,
    total: 1787.2,
    timestamp: 'May 20, 2023 10:30 AM'
  }, {
    id: 2,
    type: 'sell',
    user: '0xabcdef0123456789abcdef0123456789abcdef01',
    stock: 'ETH',
    amount: 5,
    price: 334.58,
    total: 1672.9,
    timestamp: 'May 19, 2023 3:45 PM'
  }, {
    id: 3,
    type: 'buy',
    user: '0x9876543210fedcba9876543210fedcba98765432',
    stock: 'SOL',
    amount: 8,
    price: 128.91,
    total: 1031.28,
    timestamp: 'May 18, 2023 2:15 PM'
  }, {
    id: 4,
    type: 'buy',
    user: '0xfedcba9876543210fedcba9876543210fedcba98',
    stock: 'DOT',
    amount: 4,
    price: 245.34,
    total: 981.36,
    timestamp: 'May 18, 2023 11:20 AM'
  }, {
    id: 5,
    type: 'sell',
    user: '0x1234567890123456789012345678901234567890',
    stock: 'ADA',
    amount: 3,
    price: 134.67,
    total: 404.01,
    timestamp: 'May 17, 2023 9:50 AM'
  }];
  return <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center mb-6">
          <ShieldIcon className="h-6 w-6 text-blue-600 mr-2" />
          <h1 className="text-2xl font-bold">Admin Panel</h1>
        </div>
        {!walletAddress ? <div className="bg-white rounded-lg shadow-md p-6">
            <WalletConnect onConnect={handleWalletConnect} />
          </div> : !isAdmin ? <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <AlertCircleIcon className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Admin Access Required</h2>
            <p className="text-gray-600">
              You need admin privileges to access this panel. Please connect
              with an admin wallet or contact the platform administrator.
            </p>
          </div> : <div>
            {/* Admin Navigation Tabs */}
            <div className="bg-white rounded-lg shadow-md mb-6">
              <div className="flex overflow-x-auto">
                <button onClick={() => setActiveTab('stocks')} className={`px-4 py-3 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'stocks' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                  <DatabaseIcon className="h-4 w-4 mr-2" />
                  Manage Stocks
                </button>
                <button onClick={() => setActiveTab('users')} className={`px-4 py-3 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'users' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Stock
                </button>
                <button onClick={() => setActiveTab('transactions')} className={`px-4 py-3 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'transactions' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                  <DollarSignIcon className="h-4 w-4 mr-2" />
                  Transactions
                </button>
                <button onClick={() => setActiveTab('settings')} className={`px-4 py-3 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'settings' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                  <SettingsIcon className="h-4 w-4 mr-2" />
                  Platform Settings
                </button>
              </div>
            </div>
            {error && <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-md flex items-start">
                <AlertCircleIcon className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>}
            {success && <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-md flex items-start">
                <CheckCircleIcon className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                <p>{success}</p>
              </div>}
            {isLoading && activeTab === 'stocks' ? <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
              </div> : <div>
                {/* Stocks Management */}
                {activeTab === 'stocks' && (
                  <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200">
                      <h2 className="text-lg font-bold">Manage Stocks</h2>
                    </div>
                    {stocks.length === 0 ? (
                      <div className="p-6 text-center">
                        <p className="text-gray-500">
                          No stocks found in the platform.
                        </p>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                ID
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Symbol
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Name
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Stock Address
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Price
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Exist
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                CreatedByAdmin
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {[...stocks, ...ownedStocks].map((stock, index) => (
                              <tr key={stock[2]}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {index + 1}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {stock[0]}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {stock[1]}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="font-medium text-gray-900">
                                    {stock[2]}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center space-x-2">
                                    <span className="text-sm font-medium text-gray-900">
                                      {stockPrices[stock[0]] || '...'} USD
                                    </span>

                                    <button
                                      onClick={async () => {
                                        const { formatted } = await getStockPrice(stock[0]);
                                        setStockPrices(prev => ({ ...prev, [stock[0]]: formatted }));
                                      }}
                                      className="text-blue-600 hover:text-blue-800 p-1 rounded-md hover:bg-blue-100 transition-colors"
                                    >
                                      <RefreshIcon className="h-5 w-5" />
                                    </button>

                                    {/* Show "Update Price" if price is 0.0 */}
                                    {stockPrices[stock[0]] === "0.0" && (
                                      <button
                                        onClick={async () => {
                                          await updateStockPrice(stock[0]);
                                          alert("Price update requested!");
                                        }}
                                        className="text-green-600 hover:text-green-800 p-1 rounded-md hover:bg-green-100 transition-colors"
                                      >
                                        Update Price
                                      </button>
                                    )}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {stock[3] ? 'Yes' : 'No'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {stock?.createdByAdmin ? 'Yes' : 'No'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}
                {/* User Management */}
                {activeTab === 'users' && <div className="bg-white rounded-lg shadow-md overflow-hidden px-6 py-4">
                  <h2 className="text-lg font-bold mb-6">
                    Add Stock Panel
                  </h2>
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-md font-medium mb-4">
                        Please enter needed information's for add a stock
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="stockName" className="block text-sm font-medium text-gray-700 mb-1">
                            Stock Name
                          </label>
                          <input 
                            type="text" 
                            id="stockName"
                            value={newStock.name}
                            onChange={(e) => setNewStock({ ...newStock, name: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                          />
                        </div>
                        <div>
                          <label htmlFor="stockSymbol" className="block text-sm font-medium text-gray-700 mb-1">
                            StockSymbol
                          </label>
                          <input 
                            type="text" 
                            id="stockSymbol" 
                            value={newStock.symbol}
                            onChange={(e) => setNewStock({ ...newStock, symbol: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                          />
                        </div>
                      </div>
                    </div>
                    <div className="pt-4">
                      <button 
                        onClick={handleAddStock}
                        disabled={isAdding || !newStock.name || !newStock.symbol}
                        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </div>}
                {/* Transactions */}
                {activeTab === 'transactions' && <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-bold">Admin Transaction History</h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Txn Hash</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">To</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Value (ETH)</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Block</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {adminTxs.map(tx => (
                          <tr key={tx.hash}>
                            <td className="px-6 py-4 text-sm text-blue-600 truncate max-w-[100px] md:max-w-[150px]">
                              <a href={`https://sepolia.etherscan.io/tx/${tx.hash}`} target="_blank" rel="noopener noreferrer">
                                {tx.hash.slice(0, 10)}...
                              </a>
                            </td>
                            <td className="px-6 py-4 text-sm">
                              <span className={`px-2 py-1 text-xs rounded-full ${
                                tx.from.toLowerCase() === ownerAddress.toLowerCase()
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-green-100 text-green-800'
                              }`}>
                                {tx.from.toLowerCase() === ownerAddress.toLowerCase() ? 'SEND' : 'RECEIVE'}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-700 truncate max-w-[150px]">
                              {tx.to}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-800">
                              {Number(tx.value) / 1e18} ETH
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                              {tx.blockNumber}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                              {new Date(tx.timeStamp * 1000).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  </div>}
                {/* Platform Settings */}
                {activeTab === 'settings' && <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-lg font-bold mb-6">
                      Platform Settings
                    </h2>
                    <div className="space-y-8">
                      <div>
                        <h3 className="text-md font-medium mb-4">
                          General Settings
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <label htmlFor="platformName" className="block text-sm font-medium text-gray-700 mb-1">
                              Platform Name
                            </label>
                            <input type="text" id="platformName" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" defaultValue="BlockStock" />
                          </div>
                          <div>
                            <label htmlFor="transactionFee" className="block text-sm font-medium text-gray-700 mb-1">
                              Transaction Fee (%)
                            </label>
                            <input type="text" id="transactionFee" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" defaultValue="0.5" />
                          </div>
                          <div className="flex items-center">
                            <input type="checkbox" id="maintenanceMode" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" defaultChecked={false} />
                            <label htmlFor="maintenanceMode" className="ml-2 block text-sm text-gray-700">
                              Enable Maintenance Mode
                            </label>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-md font-medium mb-4">
                          Admin Access
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <label htmlFor="adminWallet" className="block text-sm font-medium text-gray-700 mb-1">
                              Add Admin Wallet
                            </label>
                            <div className="flex">
                              <input type="text" id="adminWallet" className="flex-grow px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="0x..." />
                              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-md">
                                Add
                              </button>
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-gray-700 mb-2">
                              Current Admin Wallets
                            </h4>
                            <ul className="space-y-2">
                              <li className="flex justify-between items-center bg-gray-50 p-2 rounded-md">
                                <div className="flex items-center">
                                  <span className="text-xs md:text-sm truncate max-w-[200px] md:max-w-[300px]">
                                    {ownerAddress}
                                    (Owner)
                                  </span>
                                  <button onClick={() => copyToClipboard(ownerAddress)} className="ml-2 text-blue-500 hover:text-blue-700" title="Copy address">
                                    <CopyIcon className="h-4 w-4" />
                                  </button>
                                </div>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="pt-4 border-t border-gray-200">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
                          Save Settings
                        </button>
                      </div>
                    </div>
                  </div>}
              </div>}
          </div>}
      </div>
    </Layout>;
};