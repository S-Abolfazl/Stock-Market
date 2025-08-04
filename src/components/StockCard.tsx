import React from 'react';
import { TrendingUpIcon, TrendingDownIcon, MoreHorizontalIcon } from 'lucide-react';
import { formatCurrency } from '../contract';
interface StockCardProps {
  id: number;
  name: string;
  symbol: string;
  price: number;
  change: number;
  onClick?: () => void;
}
export const StockCard = ({
  id,
  name,
  symbol,
  price,
  change,
  onClick
}: StockCardProps) => {
  const isPositive = change >= 0;
  return <div onClick={onClick} className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow duration-200 cursor-pointer">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg">{symbol}</h3>
          <p className="text-gray-600 text-sm">{name}</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreHorizontalIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-4">
        <p className="text-2xl font-bold">{formatCurrency(price)}</p>
        <div className={`flex items-center mt-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? <TrendingUpIcon className="h-4 w-4 mr-1" /> : <TrendingDownIcon className="h-4 w-4 mr-1" />}
          <span className="font-medium">
            {isPositive ? '+' : ''}
            {change.toFixed(2)}%
          </span>
        </div>
      </div>
      <div className="mt-4 flex space-x-2">
        <button className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700 transition-colors duration-200">
          Buy
        </button>
        <button className="bg-gray-200 text-gray-800 px-3 py-1 rounded-md text-sm hover:bg-gray-300 transition-colors duration-200">
          Sell
        </button>
      </div>
    </div>;
};