import React, { useEffect, useState } from 'react';
import { BarChart3Icon, TrendingUpIcon, TrendingDownIcon, WalletIcon, DollarSignIcon, ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout/Layout';
import { StockCard } from '../components/StockCard';
import { Chart } from '../components/Chart';
import { WalletConnect } from '../components/WalletConnect';
import { getAllStocks, getUserTokens, checkWalletConnection } from '../utils/blockchain';
export const Dashboard = () => {
  const [stocks, setStocks] = useState([]);
  const [userTokens, setUserTokens] = useState([]);
  const [walletAddress, setWalletAddress] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [marketOverview, setMarketOverview] = useState({
    totalValue: 0,
    dailyChange: 0,
    topGainer: {
      name: '',
      change: 0
    },
    topLoser: {
      name: '',
      change: 0
    }
  });
  // Mock data for the chart
  const chartData = [{
    date: 'Jan',
    price: 150
  }, {
    date: 'Feb',
    price: 180
  }, {
    date: 'Mar',
    price: 160
  }, {
    date: 'Apr',
    price: 210
  }, {
    date: 'May',
    price: 240
  }, {
    date: 'Jun',
    price: 280
  }, {
    date: 'Jul',
    price: 320
  }];
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Check if wallet is connected
        const connection = await checkWalletConnection();
        if (connection.connected) {
          setWalletAddress(connection.address);
          // Fetch stocks data
          const stocksResult = await getAllStocks();
          if (stocksResult.success) {
            setStocks(stocksResult.stocks.map(stock => ({
              ...stock,
              // Add mock change percentage
              change: Math.random() * 10 * (Math.random() > 0.5 ? 1 : -1)
            })));
            // Fetch user tokens
            const tokensResult = await getUserTokens(connection.address);
            if (tokensResult.success) {
              setUserTokens(tokensResult.tokens);
            }
            // Calculate market overview
            const totalValue = stocksResult.stocks.reduce((sum, stock) => sum + parseFloat(stock.currentPrice) * parseFloat(stock.availableSupply), 0);
            const changes = stocksResult.stocks.map(stock => ({
              name: stock.name,
              change: Math.random() * 10 * (Math.random() > 0.5 ? 1 : -1)
            }));
            setMarketOverview({
              totalValue,
              dailyChange: Math.random() * 5 * (Math.random() > 0.5 ? 1 : -1),
              topGainer: changes.reduce((max, stock) => stock.change > max.change ? stock : max, {
                name: '',
                change: -Infinity
              }),
              topLoser: changes.reduce((min, stock) => stock.change < min.change ? stock : min, {
                name: '',
                change: Infinity
              })
            });
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
    // Mock data for demo purposes if no wallet is connected
    setTimeout(() => {
      if (!walletAddress) {
        setStocks([{
          id: 0,
          name: 'Apple Inc.',
          symbol: 'AAPL',
          price: 178.72,
          change: 1.25
        }, {
          id: 1,
          name: 'Microsoft Corp.',
          symbol: 'MSFT',
          price: 334.58,
          change: -0.75
        }, {
          id: 2,
          name: 'Amazon.com Inc.',
          symbol: 'AMZN',
          price: 128.91,
          change: 2.14
        }, {
          id: 3,
          name: 'Tesla Inc.',
          symbol: 'TSLA',
          price: 245.34,
          change: -1.87
        }, {
          id: 4,
          name: 'Alphabet Inc.',
          symbol: 'GOOGL',
          price: 134.67,
          change: 0.43
        }]);
        setMarketOverview({
          totalValue: 15870000000,
          dailyChange: 1.23,
          topGainer: {
            name: 'Amazon.com Inc.',
            change: 2.14
          },
          topLoser: {
            name: 'Tesla Inc.',
            change: -1.87
          }
        });
        setIsLoading(false);
      }
    }, 1000);
  }, [walletAddress]);
  const handleWalletConnect = address => {
    setWalletAddress(address);
  };
  return <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
        {isLoading ? <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div> : <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Market Overview */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-bold mb-4">Market Overview</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-md">
                    <p className="text-sm text-gray-500">Total Market Value</p>
                    <p className="text-xl font-bold">
                      ${(marketOverview.totalValue / 1000000000).toFixed(2)}B
                    </p>
                  </div>
                  <div className={`p-4 rounded-md ${marketOverview.dailyChange >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
                    <p className="text-sm text-gray-500">Daily Change</p>
                    <p className={`text-xl font-bold flex items-center ${marketOverview.dailyChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {marketOverview.dailyChange >= 0 ? <TrendingUpIcon className="h-5 w-5 mr-1" /> : <TrendingDownIcon className="h-5 w-5 mr-1" />}
                      {marketOverview.dailyChange.toFixed(2)}%
                    </p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-md">
                    <p className="text-sm text-gray-500">Top Gainer</p>
                    <p className="text-lg font-medium truncate">
                      {marketOverview.topGainer.name}
                    </p>
                    <p className="text-green-600 font-bold">
                      +{marketOverview.topGainer.change.toFixed(2)}%
                    </p>
                  </div>
                  <div className="bg-red-50 p-4 rounded-md">
                    <p className="text-sm text-gray-500">Top Loser</p>
                    <p className="text-lg font-medium truncate">
                      {marketOverview.topLoser.name}
                    </p>
                    <p className="text-red-600 font-bold">
                      {marketOverview.topLoser.change.toFixed(2)}%
                    </p>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-medium">Market Trend</h3>
                    <select className="text-sm border rounded-md px-2 py-1">
                      <option>Last 7 days</option>
                      <option>Last 30 days</option>
                      <option>Last 90 days</option>
                    </select>
                  </div>
                  <Chart data={chartData} height={250} />
                </div>
              </div>
              {/* Top Stocks */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold">Top Stocks</h2>
                  <Link to="/trade-page" className="text-blue-600 hover:text-blue-800 text-sm flex items-center">
                    View All <ArrowRightIcon className="h-4 w-4 ml-1" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {stocks.slice(0, 6).map(stock => <StockCard key={stock.id} id={stock.id} name={stock.name} symbol={stock.symbol} price={stock.price} change={stock.change} onClick={() => {
                // Navigate to stock detail page
              }} />)}
                </div>
              </div>
              {/* Recent Transactions */}
              {walletAddress && <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-lg font-bold mb-4">
                    Recent Transactions
                  </h2>
                  {userTokens.length > 0 ? <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead>
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Stock
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Type
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Amount
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Price
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Date
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {/* Mock transactions */}
                          <tr>
                            <td className="px-4 py-4 whitespace-nowrap">
                              <div className="font-medium">AAPL</div>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap">
                              <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                                Buy
                              </span>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap">
                              10 shares
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap">
                              $178.72
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-gray-500">
                              Today, 10:30 AM
                            </td>
                          </tr>
                          <tr>
                            <td className="px-4 py-4 whitespace-nowrap">
                              <div className="font-medium">MSFT</div>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap">
                              <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                                Sell
                              </span>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap">
                              5 shares
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap">
                              $334.58
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-gray-500">
                              Yesterday, 3:45 PM
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div> : <div className="text-center py-6">
                      <DollarSignIcon className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-500 mb-4">No transactions yet</p>
                      <Link to="/trade-page" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out">
                        Start Trading
                      </Link>
                    </div>}
                </div>}
            </div>
            {/* Sidebar */}
            <div className="space-y-6">
              {/* Wallet Connect */}
              <WalletConnect onConnect={handleWalletConnect} />
              {/* Portfolio Summary (only show if wallet is connected) */}
              {walletAddress && <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-lg font-bold mb-4">Portfolio Summary</h2>
                  {userTokens.length > 0 ? <div>
                      <div className="mb-6">
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-600">Total Value</span>
                          <span className="font-bold">$12,345.67</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">
                            Total Profit/Loss
                          </span>
                          <span className="font-bold text-green-600">
                            +$1,234.56 (10.5%)
                          </span>
                        </div>
                      </div>
                      <h3 className="font-medium text-gray-700 mb-3">
                        Your Stocks
                      </h3>
                      <div className="space-y-3">
                        {userTokens.slice(0, 3).map((token, index) => <div key={index} className="flex justify-between items-center">
                            <div>
                              <div className="font-medium">{token.symbol}</div>
                              <div className="text-sm text-gray-500">
                                {token.balance} shares
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-medium">
                                ${parseFloat(token.value).toFixed(2)}
                              </div>
                              <div className={`text-sm ${parseFloat(token.currentPrice) > 100 ? 'text-green-600' : 'text-red-600'}`}>
                                {parseFloat(token.currentPrice) > 100 ? '+' : ''}
                                {((parseFloat(token.currentPrice) - 100) / 100 * 100).toFixed(2)}
                                %
                              </div>
                            </div>
                          </div>)}
                      </div>
                      <div className="mt-4 pt-4 border-t">
                        <Link to="/my-tokens" className="text-blue-600 hover:text-blue-800 text-sm flex items-center justify-center">
                          View Full Portfolio{' '}
                          <ArrowRightIcon className="h-4 w-4 ml-1" />
                        </Link>
                      </div>
                    </div> : <div className="text-center py-6">
                      <WalletIcon className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-500 mb-4">
                        No stocks in your portfolio yet
                      </p>
                      <Link to="/trade-page" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out">
                        Start Trading
                      </Link>
                    </div>}
                </div>}
              {/* Market News */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-bold mb-4">Market News</h2>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h3 className="font-medium mb-1">
                      Tech Stocks Rally on Strong Earnings
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Major tech companies reported better-than-expected
                      quarterly results, driving market gains.
                    </p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                  <div className="border-b pb-4">
                    <h3 className="font-medium mb-1">
                      Fed Signals Potential Rate Cut
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      The Federal Reserve indicated it may consider reducing
                      interest rates in the coming months.
                    </p>
                    <p className="text-xs text-gray-500">5 hours ago</p>
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">
                      Oil Prices Stabilize After Recent Volatility
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Crude oil prices have stabilized following weeks of
                      fluctuation due to supply concerns.
                    </p>
                    <p className="text-xs text-gray-500">Yesterday</p>
                  </div>
                </div>
                <a href="#" className="block mt-4 text-blue-600 hover:text-blue-800 text-sm text-center">
                  View All News
                </a>
              </div>
            </div>
          </div>}
      </div>
    </Layout>;
};