import React from 'react';
import { GithubIcon, TwitterIcon, LinkedinIcon, HeartIcon } from 'lucide-react';
export const Footer = () => {
  return <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">BlockStock</h3>
            <p className="text-gray-400">
              A decentralized stock market platform built on blockchain
              technology. Trade stocks securely and transparently.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition duration-150 ease-in-out">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition duration-150 ease-in-out">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition duration-150 ease-in-out">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition duration-150 ease-in-out">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition duration-150 ease-in-out">
                <TwitterIcon className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition duration-150 ease-in-out">
                <LinkedinIcon className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition duration-150 ease-in-out">
                <GithubIcon className="h-6 w-6" />
              </a>
            </div>
            <p className="mt-4 text-gray-400">
              Subscribe to our newsletter for updates
            </p>
            <div className="mt-2 flex">
              <input type="email" placeholder="Your email" className="px-3 py-2 text-black rounded-l-md focus:outline-none" />
              <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-r-md transition duration-150 ease-in-out">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} BlockStock. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};