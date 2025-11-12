'use client';

import { useAccount, useChainId, useSwitchChain } from 'wagmi';
import { mainnet, sepolia, goerli } from 'wagmi/chains';

export function NetworkInfo() {
  const { isConnected } = useAccount();
  const chainId = useChainId();
  const { chains, switchChain } = useSwitchChain();

  if (!isConnected) {
    return null;
  }

  const currentChain = chains.find(chain => chain.id === chainId);

  const getChainColor = (id: number) => {
    switch (id) {
      case mainnet.id:
        return 'bg-blue-500';
      case sepolia.id:
        return 'bg-purple-500';
      case goerli.id:
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Network</h2>
      
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${getChainColor(chainId)} animate-pulse`}></div>
          <div>
            <p className="text-sm text-gray-500">Connected to</p>
            <p className="text-xl font-semibold text-gray-800">{currentChain?.name || 'Unknown Network'}</p>
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-500 mb-2">Switch Network</p>
          <div className="flex flex-wrap gap-2">
            {chains.map((chain) => (
              <button
                key={chain.id}
                onClick={() => switchChain({ chainId: chain.id })}
                disabled={chain.id === chainId}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  chain.id === chainId
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
              >
                {chain.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
