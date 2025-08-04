import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout/Layout';
import { StockCard } from '../components/StockCard';
import { Chart } from '../components/Chart';
import { TradeForm } from '../components/TradeForm';
import { WalletConnect } from '../components/WalletConnect';
import { getAllStocks, checkWalletConnection } from '../utils/blockchain';
import { SearchIcon, FilterIcon } from 'lucide-react';
export const TradePage = () => {
  const [stocks, setStocks] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [walletAddress, setWalletAddress] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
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
          // Fetch stocks data
          const stocksResult = await getAllStocks();
          if (stocksResult.success) {
            const stocksWithChartData = stocksResult.stocks.map(stock => ({
              ...stock,
              chartData: generateChartData(),
              // Add mock change percentage
              change: Math.random() * 10 * (Math.random() > 0.5 ? 1 : -1),
              // Convert currentPrice to a number to prevent toFixed errors
              price: parseFloat(stock.currentPrice)
            }));
            setStocks(stocksWithChartData);
            if (stocksWithChartData.length > 0) {
              setSelectedStock(stocksWithChartData[0]);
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
      if (stocks.length === 0) {
        const mockStocks = [{
          id: 0,
          name: 'Bitcoin',
          symbol: 'BTC',
          price: 42178.72,
          change: 1.25,
          chartData: generateChartData()
        }, {
          id: 1,
          name: 'Ethereum',
          symbol: 'ETH',
          price: 2334.58,
          change: -0.75,
          chartData: generateChartData()
        }, {
          id: 2,
          name: 'Solana',
          symbol: 'SOL',
          price: 128.91,
          change: 2.14,
          chartData: generateChartData()
        }, {
          id: 3,
          name: 'Polkadot',
          symbol: 'DOT',
          price: 15.34,
          change: -1.87,
          chartData: generateChartData()
        }, {
          id: 4,
          name: 'Cardano',
          symbol: 'ADA',
          price: 0.67,
          change: 0.43,
          chartData: generateChartData()
        }, {
          id: 5,
          name: 'Ripple',
          symbol: 'XRP',
          price: 0.59,
          change: 3.21,
          chartData: generateChartData()
        }, {
          id: 6,
          name: 'Dogecoin',
          symbol: 'DOGE',
          price: 0.12,
          change: 4.76,
          chartData: generateChartData()
        }, {
          id: 7,
          name: 'Avalanche',
          symbol: 'AVAX',
          price: 34.42,
          change: -0.32,
          chartData: generateChartData()
        }];
        setStocks(mockStocks);
        if (mockStocks.length > 0) {
          setSelectedStock(mockStocks[0]);
        }
        setIsLoading(false);
      }
    }, 1000);
  }, []);
  const handleWalletConnect = address => {
    setWalletAddress(address);
  };
  const handleStockSelect = stock => {
    setSelectedStock(stock);
  };
  const handleTradeComplete = () => {
    // Refresh data after a successful trade
    // In a real app, you would fetch updated data here
  };
  const filteredStocks = stocks.filter(stock => stock.name.toLowerCase().includes(searchTerm.toLowerCase()) || stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()));
  const sortedStocks = [...filteredStocks].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'priceAsc':
        return a.price - b.price;
      case 'priceDesc':
        return b.price - a.price;
      case 'changeAsc':
        return a.change - b.change;
      case 'changeDesc':
        return b.change - a.change;
      default:
        return 0;
    }
  });
  return <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold mb-6">Trade Stocks</h1>
        {isLoading ? <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div> : <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Stock List */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
              <div className="mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <SearchIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input type="text" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="Search stocks..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                  </div>
                  <div className="flex items-center">
                    <FilterIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <select className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                      <option value="name">Name (A-Z)</option>
                      <option value="priceAsc">Price (Low to High)</option>
                      <option value="priceDesc">Price (High to Low)</option>
                      <option value="changeAsc">Change (Low to High)</option>
                      <option value="changeDesc">Change (High to Low)</option>
                    </select>
                  </div>
                </div>
              </div>
              {sortedStocks.length === 0 ? <div className="text-center py-8">
                  <p className="text-gray-500">
                    No stocks found matching your search.
                  </p>
                </div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sortedStocks.map(stock => <div key={stock.id} onClick={() => handleStockSelect(stock)} className={`cursor-pointer ${selectedStock?.id === stock.id ? 'ring-2 ring-blue-500 rounded-lg' : ''}`}>
                      <StockCard id={stock.id} name={stock.name} symbol={stock.symbol} price={stock.price} change={stock.change} />
                    </div>)}
                </div>}
            </div>
            {/* Trade Panel */}
            <div className="space-y-6">
              {!walletAddress ? <WalletConnect onConnect={handleWalletConnect} /> : selectedStock ? <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-lg font-bold mb-4">
                    {selectedStock.name} ({selectedStock.symbol})
                  </h2>
                  <div className="mb-6">
                    <Chart data={selectedStock.chartData} height={200} />
                  </div>
                  <div className="mb-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Current Price</p>
                        <p className="text-xl font-bold">
                          $
                          {typeof selectedStock.price === 'number' ? selectedStock.price.toFixed(2) : '0.00'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">24h Change</p>
                        <p className={`text-xl font-bold ${selectedStock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {selectedStock.change >= 0 ? '+' : ''}
                          {selectedStock.change.toFixed(2)}%
                        </p>
                      </div>
                    </div>
                  </div>
                  <TradeForm stockId={selectedStock.id} stockName={selectedStock.name} stockSymbol={selectedStock.symbol} currentPrice={selectedStock.price || 0} availableBalance={10000} // Mock balance
            availableShares={100} // Mock shares
            onTradeComplete={handleTradeComplete} />
                </div> : <div className="bg-white rounded-lg shadow-md p-6 text-center">
                  <p className="text-gray-500">Select a stock to trade.</p>
                </div>}
            </div>
          </div>}
      </div>
    </Layout>;
};