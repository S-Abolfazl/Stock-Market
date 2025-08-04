import React, { useState } from 'react';
import { buyStock, sellStock } from '../utils/blockchain';
interface TradeFormProps {
  stockId: number;
  stockName: string;
  stockSymbol: string;
  currentPrice: number;
  availableBalance?: number;
  availableShares?: number;
  onTradeComplete?: () => void;
}
export const TradeForm = ({
  stockId,
  stockName,
  stockSymbol,
  currentPrice,
  availableBalance = 0,
  availableShares = 0,
  onTradeComplete
}: TradeFormProps) => {
  const [activeTab, setActiveTab] = useState('buy');
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*\.?\d*$/.test(value) || value === '') {
      setAmount(value);
      setError('');
    }
  };
  const calculateTotal = () => {
    if (!amount) return 0;
    return parseFloat(amount) * currentPrice;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    const parsedAmount = parseFloat(amount);
    if (activeTab === 'buy') {
      if (calculateTotal() > availableBalance) {
        setError('Insufficient balance');
        return;
      }
    } else {
      if (parsedAmount > availableShares) {
        setError('Insufficient shares');
        return;
      }
    }
    setIsLoading(true);
    try {
      let result;
      if (activeTab === 'buy') {
        result = await buyStock(stockId, parsedAmount, currentPrice.toString());
      } else {
        result = await sellStock(stockId, parsedAmount);
      }
      if (result.success) {
        setSuccess(`Successfully ${activeTab === 'buy' ? 'bought' : 'sold'} ${amount} shares of ${stockSymbol}`);
        setAmount('');
        if (onTradeComplete) {
          onTradeComplete();
        }
      } else {
        setError(result.error || 'Transaction failed');
      }
    } catch (error) {
      setError(error.message || 'Transaction failed');
    } finally {
      setIsLoading(false);
    }
  };
  return <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex border-b mb-6">
        <button className={`py-2 px-4 ${activeTab === 'buy' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`} onClick={() => setActiveTab('buy')}>
          Buy
        </button>
        <button className={`py-2 px-4 ${activeTab === 'sell' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`} onClick={() => setActiveTab('sell')}>
          Sell
        </button>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-bold">
          {stockName} ({stockSymbol})
        </h3>
        <p className="text-gray-600">
          Current Price: ${currentPrice.toFixed(2)}
        </p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
            Amount (Shares)
          </label>
          <input type="text" id="amount" value={amount} onChange={handleAmountChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="0" />
        </div>
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Total</span>
            <span>${calculateTotal().toFixed(2)}</span>
          </div>
          {activeTab === 'buy' && <div className="flex justify-between text-sm text-gray-600">
              <span>Available Balance</span>
              <span>${availableBalance.toFixed(2)}</span>
            </div>}
          {activeTab === 'sell' && <div className="flex justify-between text-sm text-gray-600">
              <span>Available Shares</span>
              <span>{availableShares}</span>
            </div>}
        </div>
        {error && <div className="mb-4 p-2 bg-red-100 text-red-700 rounded-md text-sm">
            {error}
          </div>}
        {success && <div className="mb-4 p-2 bg-green-100 text-green-700 rounded-md text-sm">
            {success}
          </div>}
        <button type="submit" disabled={isLoading} className={`w-full py-2 px-4 rounded-md font-medium text-white ${activeTab === 'buy' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-600 hover:bg-red-700'} disabled:opacity-50 disabled:cursor-not-allowed`}>
          {isLoading ? 'Processing...' : activeTab === 'buy' ? 'Buy Shares' : 'Sell Shares'}
        </button>
      </form>
    </div>;
};