# Web3 DApp - Decentralized Application

A modern, full-featured Web3 decentralized application built with Next.js, TypeScript, Wagmi, and RainbowKit. This DApp provides a beautiful interface for connecting wallets, viewing balances, and sending transactions on the Ethereum blockchain.

## 🚀 Features

- **🔐 Wallet Connection**: Seamless integration with MetaMask, WalletConnect, Rainbow, and other popular wallets via RainbowKit
- **💰 Balance Display**: Real-time ETH balance viewing for connected wallets
- **📡 Multi-Network Support**: Support for Ethereum Mainnet, Sepolia, and Goerli testnets
- **💸 Send Transactions**: Easy-to-use interface for sending ETH to other addresses
- **🎨 Modern UI**: Beautiful, responsive design with gradient backgrounds and smooth animations
- **⚡ Fast & Secure**: Built with the latest Web3 technologies for optimal performance and security

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Web3 Libraries**:
  - [Wagmi](https://wagmi.sh/) - React Hooks for Ethereum
  - [Viem](https://viem.sh/) - TypeScript Interface for Ethereum
  - [RainbowKit](https://www.rainbowkit.com/) - Wallet Connection UI
  - [Ethers.js](https://docs.ethers.org/) - Ethereum Library
  - [TanStack Query](https://tanstack.com/query) - Data Fetching & Caching

## 📦 Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd web3-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure WalletConnect Project ID** (Optional but recommended):
   - Visit [WalletConnect Cloud](https://cloud.walletconnect.com)
   - Create a new project and get your Project ID
   - Update `lib/wagmi.ts` with your Project ID:
     ```typescript
     projectId: 'YOUR_PROJECT_ID'
     ```

## 🚀 Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Production Build

Build the application for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## 📱 Usage

### 1. Connect Your Wallet

- Click the "Connect Wallet" button in the header or on the landing page
- Select your preferred wallet from the RainbowKit modal
- Approve the connection in your wallet extension

### 2. View Account Information

Once connected, you'll see:
- Your wallet address
- Current ETH balance
- Connected network status

### 3. Switch Networks

- Navigate to the Network section
- Click on any available network (Mainnet, Sepolia, Goerli)
- Approve the network switch in your wallet

### 4. Send Transactions

- Enter the recipient's wallet address
- Specify the amount of ETH to send
- Click "Send Transaction"
- Confirm the transaction in your wallet
- View the transaction hash and confirmation status

## 🏗️ Project Structure

```
web3-app/
├── app/
│   ├── layout.tsx          # Root layout with Web3 providers
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles
├── components/
│   ├── Providers.tsx       # Web3 provider wrapper
│   ├── AccountInfo.tsx     # Display wallet info and balance
│   ├── NetworkInfo.tsx     # Network status and switching
│   └── SendTransaction.tsx # Transaction sending form
├── lib/
│   └── wagmi.ts           # Wagmi configuration
├── public/                # Static assets
├── package.json           # Dependencies and scripts
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── next.config.ts         # Next.js configuration
```

## 🔧 Configuration

### Supported Networks

The application currently supports:
- **Ethereum Mainnet** (Chain ID: 1)
- **Sepolia Testnet** (Chain ID: 11155111)
- **Goerli Testnet** (Chain ID: 5)

To add more networks, edit `lib/wagmi.ts`:

```typescript
import { mainnet, sepolia, goerli, polygon } from 'wagmi/chains';

export const config = getDefaultConfig({
  // ...
  chains: [mainnet, sepolia, goerli, polygon],
  // ...
});
```

## 🧪 Testing

### Prerequisites for Testing

1. **Install a Web3 Wallet**:
   - [MetaMask](https://metamask.io/) (recommended)
   - [Rainbow Wallet](https://rainbow.me/)
   - Or any WalletConnect-compatible wallet

2. **Get Test ETH** (for testnets):
   - Sepolia Faucet: [https://sepoliafaucet.com/](https://sepoliafaucet.com/)
   - Goerli Faucet: [https://goerlifaucet.com/](https://goerlifaucet.com/)

### Testing Checklist

- ✅ Wallet connection works with multiple wallet providers
- ✅ Account information displays correctly
- ✅ Balance updates in real-time
- ✅ Network switching functions properly
- ✅ Transaction sending works on testnets
- ✅ Responsive design works on mobile and desktop
- ✅ Disconnect wallet functionality works

## 🎨 Customization

### Styling

The application uses Tailwind CSS for styling. You can customize:

- **Colors**: Edit the gradient colors in `app/page.tsx`
- **Layout**: Modify component layouts in respective component files
- **Theme**: Update Tailwind configuration in `tailwind.config.ts`

### RainbowKit Theme

Customize the wallet modal appearance in `components/Providers.tsx`:

```typescript
<RainbowKitProvider theme={darkTheme()}>
  {children}
</RainbowKitProvider>
```

## 🔒 Security Considerations

- **Never share your private keys or seed phrases**
- **Always verify transaction details before confirming**
- **Use testnets for development and testing**
- **Be cautious when connecting to unknown DApps**
- **Keep your wallet software updated**

## 🐛 Troubleshooting

### Wallet Connection Issues

- Ensure your wallet extension is installed and unlocked
- Check that you're on a supported network
- Try refreshing the page and reconnecting

### Transaction Failures

- Verify you have sufficient ETH for gas fees
- Check that the recipient address is valid
- Ensure you're on the correct network

### Build Errors

- Clear the `.next` directory: `rm -rf .next`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check for TypeScript errors: `npm run build`

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Wagmi Documentation](https://wagmi.sh/)
- [RainbowKit Documentation](https://www.rainbowkit.com/docs/introduction)
- [Viem Documentation](https://viem.sh/)
- [Ethereum Development Documentation](https://ethereum.org/en/developers/docs/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Wallet connection powered by [RainbowKit](https://www.rainbowkit.com/)
- Web3 functionality by [Wagmi](https://wagmi.sh/) and [Viem](https://viem.sh/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

**Happy Building! 🚀**

For questions or support, please open an issue in the repository.
