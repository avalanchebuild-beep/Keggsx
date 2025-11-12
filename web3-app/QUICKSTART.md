# 🚀 Quick Start Guide

Get your Web3 DApp up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- A Web3 wallet (MetaMask recommended)
- Basic understanding of blockchain/Web3

## Step 1: Install Dependencies

```bash
cd web3-app
npm install
```

## Step 2: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 3: Connect Your Wallet

1. Click the **"Connect Wallet"** button
2. Select your wallet (MetaMask, WalletConnect, etc.)
3. Approve the connection in your wallet

## Step 4: Explore Features

### View Your Balance
- Your ETH balance displays automatically after connecting
- Balance updates in real-time

### Switch Networks
- Click on network buttons to switch between:
  - Ethereum Mainnet
  - Sepolia Testnet
  - Goerli Testnet

### Send a Transaction (Use Testnet!)
1. Switch to a testnet (Sepolia or Goerli)
2. Get free test ETH from a faucet:
   - Sepolia: https://sepoliafaucet.com/
   - Goerli: https://goerlifaucet.com/
3. Enter recipient address and amount
4. Click "Send Transaction"
5. Confirm in your wallet

## 🎯 What You Can Do

✅ Connect multiple wallet types  
✅ View wallet address and balance  
✅ Switch between Ethereum networks  
✅ Send ETH transactions  
✅ View transaction status and hash  
✅ Disconnect wallet  

## 🔧 Optional: Configure WalletConnect

For better wallet support, get a free Project ID:

1. Visit https://cloud.walletconnect.com
2. Create a project
3. Copy your Project ID
4. Update `lib/wagmi.ts`:
   ```typescript
   projectId: 'YOUR_PROJECT_ID'
   ```

## 📱 Mobile Testing

The app is fully responsive! Test on mobile by:

1. Ensure your computer and phone are on the same network
2. Note the Network URL from the terminal (e.g., `http://192.168.0.2:3000`)
3. Open that URL on your mobile browser
4. Use a mobile wallet app (Rainbow, MetaMask Mobile, etc.)

## 🐛 Common Issues

**Wallet won't connect?**
- Make sure your wallet extension is unlocked
- Try refreshing the page
- Check browser console for errors

**Transaction failing?**
- Ensure you have enough ETH for gas fees
- Verify you're on the correct network
- Check the recipient address is valid

**Build errors?**
- Delete `.next` folder and rebuild
- Clear node_modules: `rm -rf node_modules && npm install`

## 🎨 Customize Your DApp

Want to make it your own?

- **Change colors**: Edit gradients in `app/page.tsx`
- **Add features**: Create new components in `components/`
- **Support more chains**: Update `lib/wagmi.ts`
- **Modify styling**: Edit Tailwind classes

## 📚 Next Steps

- Read the full [README.md](./README.md)
- Explore [Wagmi documentation](https://wagmi.sh/)
- Learn about [RainbowKit customization](https://www.rainbowkit.com/docs/custom-theme)
- Build your own smart contract interactions

## 🎉 You're Ready!

Your Web3 DApp is now running. Start building the decentralized future! 🚀

---

Need help? Check the [README.md](./README.md) for detailed documentation.
