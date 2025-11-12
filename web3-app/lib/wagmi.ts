import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { mainnet, sepolia, goerli } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'Web3 DApp',
  projectId: 'YOUR_PROJECT_ID', // Get from https://cloud.walletconnect.com
  chains: [mainnet, sepolia, goerli],
  ssr: true,
});
