'use client';

import { useAccount, useBalance, useDisconnect } from 'wagmi';
import { formatEther } from 'viem';

export function AccountInfo() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({ address });
  const { disconnect } = useDisconnect();

  if (!isConnected || !address) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Account Info</h2>
        <button
          onClick={() => disconnect()}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
        >
          Disconnect
        </button>
      </div>
      
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-500 mb-1">Wallet Address</p>
          <p className="text-lg font-mono bg-gray-50 p-3 rounded-lg break-all text-gray-800">
            {address}
          </p>
        </div>
        
        <div>
          <p className="text-sm text-gray-500 mb-1">Balance</p>
          <p className="text-3xl font-bold text-gray-800">
            {balance ? parseFloat(formatEther(balance.value)).toFixed(4) : '0.0000'} {balance?.symbol || 'ETH'}
          </p>
        </div>
      </div>
    </div>
  );
}
