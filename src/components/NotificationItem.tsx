import React from 'react';
import { AlertCircleIcon, CheckCircleIcon, InfoIcon, TrendingUpIcon, TrendingDownIcon, DollarSignIcon } from 'lucide-react';
interface NotificationItemProps {
  id: string;
  type: 'success' | 'error' | 'info' | 'price-up' | 'price-down' | 'transaction';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  onMarkAsRead: (id: string) => void;
}
export const NotificationItem = ({
  id,
  type,
  title,
  message,
  time,
  isRead,
  onMarkAsRead
}: NotificationItemProps) => {
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircleIcon className="h-6 w-6 text-green-500" />;
      case 'error':
        return <AlertCircleIcon className="h-6 w-6 text-red-500" />;
      case 'info':
        return <InfoIcon className="h-6 w-6 text-blue-500" />;
      case 'price-up':
        return <TrendingUpIcon className="h-6 w-6 text-green-500" />;
      case 'price-down':
        return <TrendingDownIcon className="h-6 w-6 text-red-500" />;
      case 'transaction':
        return <DollarSignIcon className="h-6 w-6 text-yellow-500" />;
      default:
        return <InfoIcon className="h-6 w-6 text-blue-500" />;
    }
  };
  return <div className={`p-4 border-b last:border-b-0 ${isRead ? 'bg-white' : 'bg-blue-50'} hover:bg-gray-50 transition-colors duration-150`}>
      <div className="flex">
        <div className="flex-shrink-0 mr-4">{getIcon()}</div>
        <div className="flex-grow">
          <div className="flex justify-between items-start">
            <h4 className="font-medium text-gray-900">{title}</h4>
            <span className="text-xs text-gray-500">{time}</span>
          </div>
          <p className="text-sm text-gray-600 mt-1">{message}</p>
        </div>
      </div>
      {!isRead && <div className="mt-2 flex justify-end">
          <button onClick={() => onMarkAsRead(id)} className="text-xs text-blue-600 hover:text-blue-800">
            Mark as read
          </button>
        </div>}
    </div>;
};