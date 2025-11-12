'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { AccountInfo } from '@/components/AccountInfo';
import { NetworkInfo } from '@/components/NetworkInfo';
import { SendTransaction } from '@/components/SendTransaction';

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">W3</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Web3 DApp
              </h1>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mb-8 shadow-2xl">
              <span className="text-white font-bold text-4xl">W3</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Welcome to Web3 DApp
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
              Connect your wallet to start interacting with the blockchain. 
              Send transactions, check balances, and explore the decentralized web.
            </p>
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <p className="text-gray-700 mb-4 font-medium">Get started by connecting your wallet</p>
              <ConnectButton />
            </div>
            
            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full max-w-4xl">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🔐</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Secure Wallet</h3>
                <p className="text-gray-600 text-sm">Connect with MetaMask, WalletConnect, and more</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Fast Transactions</h3>
                <p className="text-gray-600 text-sm">Send and receive crypto instantly</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🌐</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Multi-Network</h3>
                <p className="text-gray-600 text-sm">Support for Ethereum mainnet and testnets</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h2>
              <p className="text-gray-600">Manage your wallet and transactions</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-8">
                <AccountInfo />
                <NetworkInfo />
              </div>
              
              <div>
                <SendTransaction />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white/80 backdrop-blur-sm mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="text-sm">Built with Next.js, Wagmi, and RainbowKit</p>
            <p className="text-xs mt-2">Powered by Ethereum blockchain</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
