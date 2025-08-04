import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout/Layout';
import { WalletConnect } from '../components/WalletConnect';
import { NotificationItem } from '../components/NotificationItem';
import { checkWalletConnection } from '../utils/blockchain';
import { BellIcon, BellOffIcon, CheckIcon, TrashIcon } from 'lucide-react';
export const Notifications = () => {
  const [walletAddress, setWalletAddress] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');
  useEffect(() => {
    const checkConnection = async () => {
      const connection = await checkWalletConnection();
      if (connection.connected) {
        setWalletAddress(connection.address);
        // In a real app, you would fetch notifications from the backend or blockchain
        // For demo purposes, we'll use mock data
        fetchMockNotifications();
      } else {
        setIsLoading(false);
      }
    };
    checkConnection();
  }, []);
  const fetchMockNotifications = () => {
    // Mock notification data
    const mockNotifications = [{
      id: '1',
      type: 'transaction',
      title: 'Transaction Successful',
      message: 'You successfully purchased 10 shares of AAPL at $178.72 per share.',
      time: '10 minutes ago',
      isRead: false
    }, {
      id: '2',
      type: 'price-up',
      title: 'Price Alert: MSFT',
      message: 'Microsoft (MSFT) has increased by 2.5% in the last hour.',
      time: '1 hour ago',
      isRead: false
    }, {
      id: '3',
      type: 'price-down',
      title: 'Price Alert: TSLA',
      message: 'Tesla (TSLA) has decreased by 3.2% in the last hour.',
      time: '2 hours ago',
      isRead: true
    }, {
      id: '4',
      type: 'info',
      title: 'Market Update',
      message: 'The stock market has closed with an overall gain of 0.8% today.',
      time: '5 hours ago',
      isRead: true
    }, {
      id: '5',
      type: 'success',
      title: 'Wallet Connected',
      message: 'Your wallet has been successfully connected to the platform.',
      time: '1 day ago',
      isRead: true
    }, {
      id: '6',
      type: 'transaction',
      title: 'Transaction Successful',
      message: 'You successfully sold 5 shares of MSFT at $334.58 per share.',
      time: '2 days ago',
      isRead: true
    }, {
      id: '7',
      type: 'error',
      title: 'Transaction Failed',
      message: 'Your attempt to purchase AMZN shares has failed due to insufficient funds.',
      time: '3 days ago',
      isRead: false
    }];
    setNotifications(mockNotifications);
    setIsLoading(false);
  };
  const handleWalletConnect = address => {
    setWalletAddress(address);
    fetchMockNotifications();
  };
  const handleMarkAsRead = id => {
    setNotifications(notifications.map(notification => notification.id === id ? {
      ...notification,
      isRead: true
    } : notification));
  };
  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(notification => ({
      ...notification,
      isRead: true
    })));
  };
  const handleDeleteAll = () => {
    setNotifications([]);
  };
  const filteredNotifications = filter === 'all' ? notifications : filter === 'unread' ? notifications.filter(n => !n.isRead) : notifications.filter(n => n.isRead);
  const unreadCount = notifications.filter(n => !n.isRead).length;
  return <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center mb-6">
          <BellIcon className="h-6 w-6 text-blue-600 mr-2" />
          <h1 className="text-2xl font-bold">Notifications</h1>
          {unreadCount > 0 && <span className="ml-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
              {unreadCount}
            </span>}
        </div>
        {isLoading ? <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div> : !walletAddress ? <div className="bg-white rounded-lg shadow-md p-6">
            <WalletConnect onConnect={handleWalletConnect} />
          </div> : <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Notification Controls */}
            <div className="p-4 bg-gray-50 border-b flex flex-col sm:flex-row sm:items-center justify-between">
              <div className="flex space-x-4 mb-4 sm:mb-0">
                <button onClick={() => setFilter('all')} className={`px-3 py-1 rounded-md text-sm ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                  All
                </button>
                <button onClick={() => setFilter('unread')} className={`px-3 py-1 rounded-md text-sm ${filter === 'unread' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                  Unread
                </button>
                <button onClick={() => setFilter('read')} className={`px-3 py-1 rounded-md text-sm ${filter === 'read' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                  Read
                </button>
              </div>
              <div className="flex space-x-2">
                <button onClick={handleMarkAllAsRead} disabled={notifications.every(n => n.isRead)} className="flex items-center px-3 py-1 bg-gray-200 text-gray-700 hover:bg-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                  <CheckIcon className="h-4 w-4 mr-1" />
                  Mark All Read
                </button>
                <button onClick={handleDeleteAll} disabled={notifications.length === 0} className="flex items-center px-3 py-1 bg-red-100 text-red-700 hover:bg-red-200 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                  <TrashIcon className="h-4 w-4 mr-1" />
                  Clear All
                </button>
              </div>
            </div>
            {/* Notifications List */}
            <div className="divide-y divide-gray-200">
              {filteredNotifications.length === 0 ? <div className="py-12 text-center">
                  <BellOffIcon className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <h3 className="text-lg font-medium text-gray-900 mb-1">
                    No notifications
                  </h3>
                  <p className="text-gray-500">
                    {filter === 'all' ? "You don't have any notifications yet." : filter === 'unread' ? "You don't have any unread notifications." : "You don't have any read notifications."}
                  </p>
                </div> : filteredNotifications.map(notification => <NotificationItem key={notification.id} id={notification.id} type={notification.type} title={notification.title} message={notification.message} time={notification.time} isRead={notification.isRead} onMarkAsRead={handleMarkAsRead} />)}
            </div>
          </div>}
      </div>
    </Layout>;
};