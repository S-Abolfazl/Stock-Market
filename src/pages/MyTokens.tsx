import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout/Layout';
import { WalletConnect } from '../components/WalletConnect';
import { Chart } from '../components/Chart';
import { getUserTokens, checkWalletConnection } from '../utils/blockchain';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { TrendingUpIcon, TrendingDownIcon, WalletIcon, ArrowRightIcon, BarChart3Icon } from 'lucide-react';
import { Link } from 'react-router-dom';
export const MyTokens = () => {
  const [userTokens, setUserTokens] = useState([]);
  const [walletAddress, setWalletAddress] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [portfolioValue, setPortfolioValue] = useState(0);
  const [portfolioChange, setPortfolioChange] = useState(0);
  const [selectedToken, setSelectedToken] = useState(null);
  // Colors for pie chart
  const COLORS = ['#3b82f6', '#10b981', '#6366f1', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6'];
  // Mock data for the chart
  const generateChartData = () => {
    const data = [];
    const today = new Date();
    for (let i = 30; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      // Generate a somewhat realistic price movement
      const basePrice = 100 + Math.random() * 50;
      const volatility = 0.02; // 2% daily volatility
      let price = basePrice;
      if (i < 30) {
        const prevPrice = data[data.length - 1].price;
        const change = (Math.random() - 0.5) * 2 * volatility * prevPrice;
        price = prevPrice + change;
      }
      data.push({
        date: `${date.getMonth() + 1}/${date.getDate()}`,
        price: price
      });
    }
    return data;
  };
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Check if wallet is connected
        const connection = await checkWalletConnection();
        if (connection.connected) {
          setWalletAddress(connection.address);
          // Fetch user tokens
          const tokensResult = await getUserTokens(connection.address);
          if (tokensResult.success) {
            const tokensWithChartData = tokensResult.tokens.map(token => ({
              ...token,
              chartData: generateChartData(),
              // Add mock change percentage
              change: Math.random() * 10 * (Math.random() > 0.5 ? 1 : -1)
            }));
            setUserTokens(tokensWithChartData);
            // Calculate portfolio value and change
            const totalValue = tokensWithChartData.reduce((sum, token) => sum + parseFloat(token.value), 0);
            setPortfolioValue(totalValue);
            setPortfolioChange(Math.random() * 5 * (Math.random() > 0.5 ? 1 : -1));
            if (tokensWithChartData.length > 0) {
              setSelectedToken(tokensWithChartData[0]);
            }
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
    // Mock data for demo purposes
    setTimeout(() => {
      const mockTokens = [{
        id: 0,
        name: 'Apple Inc.',
        symbol: 'AAPL',
        balance: '10',
        currentPrice: '178.72',
        value: '1787.20',
        change: 1.25,
        chartData: generateChartData()
      }, {
        id: 1,
        name: 'Microsoft Corp.',
        symbol: 'MSFT',
        balance: '5',
        currentPrice: '334.58',
        value: '1672.90',
        change: -0.75,
        chartData: generateChartData()
      }, {
        id: 2,
        name: 'Amazon.com Inc.',
        symbol: 'AMZN',
        balance: '8',
        currentPrice: '128.91',
        value: '1031.28',
        change: 2.14,
        chartData: generateChartData()
      }, {
        id: 3,
        name: 'Tesla Inc.',
        symbol: 'TSLA',
        balance: '4',
        currentPrice: '245.34',
        value: '981.36',
        change: -1.87,
        chartData: generateChartData()
      }];
      setUserTokens(mockTokens);
      // Calculate portfolio value and change
      const totalValue = mockTokens.reduce((sum, token) => sum + parseFloat(token.value), 0);
      setPortfolioValue(totalValue);
      setPortfolioChange(1.35);
      if (mockTokens.length > 0) {
        setSelectedToken(mockTokens[0]);
      }
      setIsLoading(false);
    }, 1000);
  }, []);
  const handleWalletConnect = address => {
    setWalletAddress(address);
  };
  const handleTokenSelect = token => {
    setSelectedToken(token);
  };
  // Prepare data for pie chart
  const pieChartData = userTokens.map(token => ({
    name: token.symbol,
    value: parseFloat(token.value)
  }));
  return <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold mb-6">My Portfolio</h1>
        {isLoading ? <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div> : !walletAddress ? <div className="bg-white rounded-lg shadow-md p-6">
            <WalletConnect onConnect={handleWalletConnect} />
          </div> : userTokens.length === 0 ? <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <WalletIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">No Tokens Found</h2>
            <p className="text-gray-600 mb-6">
              You don't have any stocks in your portfolio yet. Start trading to
              build your portfolio.
            </p>
            <Link to="/trade-page" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition duration-150 ease-in-out inline-flex items-center">
              Browse Stocks <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
          </div> : <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Portfolio Overview */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-bold mb-4">Portfolio Overview</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-md">
                    <p className="text-sm text-gray-500">Total Value</p>
                    <p className="text-xl font-bold">
                      ${portfolioValue.toFixed(2)}
                    </p>
                  </div>
                  <div className={`p-4 rounded-md ${portfolioChange >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
                    <p className="text-sm text-gray-500">Total Change</p>
                    <p className={`text-xl font-bold flex items-center ${portfolioChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {portfolioChange >= 0 ? <TrendingUpIcon className="h-5 w-5 mr-1" /> : <TrendingDownIcon className="h-5 w-5 mr-1" />}
                      {portfolioChange.toFixed(2)}%
                    </p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-md">
                    <p className="text-sm text-gray-500">Stocks Owned</p>
                    <p className="text-xl font-bold">{userTokens.length}</p>
                  </div>
                  <div className="bg-indigo-50 p-4 rounded-md">
                    <p className="text-sm text-gray-500">Total Shares</p>
                    <p className="text-xl font-bold">
                      {userTokens.reduce((sum, token) => sum + parseInt(token.balance), 0)}
                    </p>
                  </div>
                </div>
                {/* Portfolio Chart */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-medium">Portfolio Performance</h3>
                    <select className="text-sm border rounded-md px-2 py-1">
                      <option>Last 30 days</option>
                      <option>Last 90 days</option>
                      <option>Last year</option>
                      <option>All time</option>
                    </select>
                  </div>
                  <Chart data={generateChartData()} height={250} />
                </div>
              </div>
              {/* Portfolio Composition */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-bold mb-4">
                  Portfolio Composition
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={pieChartData} cx="50%" cy="50%" labelLine={false} outerRadius={80} fill="#8884d8" dataKey="value" label={({
                      name,
                      percent
                    }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                          {pieChartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                        </Pie>
                        <Tooltip formatter={value => [`$${value.toFixed(2)}`, 'Value']} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div>
                    <h3 className="font-medium mb-3">Holdings Breakdown</h3>
                    <div className="space-y-3">
                      {userTokens.map((token, index) => <div key={index} className="flex justify-between items-center p-2 hover:bg-gray-50 rounded-md cursor-pointer" onClick={() => handleTokenSelect(token)}>
                          <div className="flex items-center">
                            <div className="w-3 h-3 rounded-full mr-2" style={{
                        backgroundColor: COLORS[index % COLORS.length]
                      }}></div>
                            <span className="font-medium">{token.symbol}</span>
                          </div>
                          <div className="text-right">
                            <div>${parseFloat(token.value).toFixed(2)}</div>
                            <div className="text-xs text-gray-500">
                              {(parseFloat(token.value) / portfolioValue * 100).toFixed(1)}
                              %
                            </div>
                          </div>
                        </div>)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Sidebar */}
            <div className="space-y-6">
              {/* Selected Token */}
              {selectedToken && <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-lg font-bold mb-4">
                    {selectedToken.name} ({selectedToken.symbol})
                  </h2>
                  <div className="mb-6">
                    <Chart data={selectedToken.chartData} height={200} />
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Shares Owned</p>
                        <p className="text-xl font-bold">
                          {selectedToken.balance}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Current Price</p>
                        <p className="text-xl font-bold">
                          ${parseFloat(selectedToken.currentPrice).toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Total Value</p>
                        <p className="text-xl font-bold">
                          ${parseFloat(selectedToken.value).toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">24h Change</p>
                        <p className={`text-xl font-bold ${selectedToken.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {selectedToken.change >= 0 ? '+' : ''}
                          {selectedToken.change.toFixed(2)}%
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <Link to={`/trade-page?stock=${selectedToken.id}`} className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-center font-medium transition duration-150 ease-in-out">
                      Buy More
                    </Link>
                    <Link to={`/trade-page?stock=${selectedToken.id}&action=sell`} className="bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded-md text-center font-medium transition duration-150 ease-in-out">
                      Sell
                    </Link>
                  </div>
                </div>}
              {/* Transaction History */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-bold mb-4">Transaction History</h2>
                <div className="space-y-3">
                  {/* Mock transaction history */}
                  <div className="border-b pb-3">
                    <div className="flex justify-between">
                      <span className="font-medium">Bought AAPL</span>
                      <span className="text-green-600 font-medium">
                        +5 shares
                      </span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>$178.72 per share</span>
                      <span>Today, 10:30 AM</span>
                    </div>
                  </div>
                  <div className="border-b pb-3">
                    <div className="flex justify-between">
                      <span className="font-medium">Sold MSFT</span>
                      <span className="text-red-600 font-medium">
                        -2 shares
                      </span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>$334.58 per share</span>
                      <span>Yesterday, 3:45 PM</span>
                    </div>
                  </div>
                  <div className="border-b pb-3">
                    <div className="flex justify-between">
                      <span className="font-medium">Bought AMZN</span>
                      <span className="text-green-600 font-medium">
                        +3 shares
                      </span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>$128.91 per share</span>
                      <span>May 15, 2023</span>
                    </div>
                  </div>
                </div>
                <button className="w-full mt-4 text-blue-600 hover:text-blue-800 text-sm font-medium">
                  View All Transactions
                </button>
              </div>
              {/* Performance Stats */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <BarChart3Icon className="h-5 w-5 text-blue-600 mr-2" />
                  <h2 className="text-lg font-bold">Performance Stats</h2>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Best Performer</span>
                    <span className="font-medium">AMZN (+2.14%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Worst Performer</span>
                    <span className="font-medium">TSLA (-1.87%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Profit/Loss</span>
                    <span className="font-medium text-green-600">
                      +$523.45 (9.8%)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>}
      </div>
    </Layout>;
};