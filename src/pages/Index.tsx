import React from 'react';
import { ArrowRightIcon, LineChartIcon, ShieldIcon, GlobeIcon, LockIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout/Layout';
export const Index = () => {
  return <Layout>
      <div className="w-full">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-10 md:mb-0">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Trade Stocks on the Blockchain
                </h1>
                <p className="text-xl mb-8 text-blue-100">
                  A decentralized stock market platform for secure, transparent,
                  and efficient trading. Take control of your investments with
                  BlockStock.
                </p>
                <div className="flex space-x-4">
                  <Link to="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition duration-150 ease-in-out flex items-center">
                    Get Started <ArrowRightIcon className="ml-2 h-5 w-5" />
                  </Link>
                  <Link to="/trade-page" className="bg-transparent border border-white hover:bg-white hover:text-blue-900 text-white px-6 py-3 rounded-md font-medium transition duration-150 ease-in-out">
                    Start Trading
                  </Link>
                </div>
              </div>
              <div className="md:w-1/2">
                <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Stock trading illustration" className="rounded-lg shadow-xl" />
              </div>
            </div>
          </div>
        </section>
        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">
                Why Choose BlockStock?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our platform combines the security of blockchain technology with
                the familiarity of traditional stock trading for a superior
                investment experience.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-8 rounded-lg text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldIcon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Secure & Transparent</h3>
                <p className="text-gray-600">
                  All transactions are recorded on the blockchain, ensuring
                  complete transparency and security for your investments.
                </p>
              </div>
              <div className="bg-gray-50 p-8 rounded-lg text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GlobeIcon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Global Access</h3>
                <p className="text-gray-600">
                  Trade stocks from anywhere in the world, 24/7, without
                  intermediaries or geographical restrictions.
                </p>
              </div>
              <div className="bg-gray-50 p-8 rounded-lg text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <LockIcon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Full Control</h3>
                <p className="text-gray-600">
                  Maintain ownership of your assets with non-custodial wallets
                  and direct blockchain transactions.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* How It Works */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">How It Works</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Getting started with BlockStock is simple. Follow these steps to
                begin your blockchain stock trading journey.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  1
                </div>
                <h3 className="text-xl font-bold mb-2">Connect Wallet</h3>
                <p className="text-gray-600">
                  Link your blockchain wallet to our platform to get started.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  2
                </div>
                <h3 className="text-xl font-bold mb-2">Browse Stocks</h3>
                <p className="text-gray-600">
                  Explore available stocks and analyze their performance data.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  3
                </div>
                <h3 className="text-xl font-bold mb-2">Buy or Sell</h3>
                <p className="text-gray-600">
                  Execute trades directly on the blockchain with no
                  intermediaries.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  4
                </div>
                <h3 className="text-xl font-bold mb-2">Manage Portfolio</h3>
                <p className="text-gray-600">
                  Track your investments and performance in real-time.
                </p>
              </div>
            </div>
            <div className="text-center mt-12">
              <Link to="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition duration-150 ease-in-out inline-flex items-center">
                Start Trading Now <ArrowRightIcon className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Revolutionize Your Trading?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of traders who have already made the switch to
              blockchain-based stock trading.
            </p>
            <div className="flex justify-center space-x-4">
              <Link to="/dashboard" className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-md font-medium transition duration-150 ease-in-out">
                Get Started
              </Link>
              <a href="#" className="bg-transparent border border-white hover:bg-white hover:text-blue-600 text-white px-6 py-3 rounded-md font-medium transition duration-150 ease-in-out">
                Learn More
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>;
};