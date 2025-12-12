# Deployment Guide

This guide covers how to deploy your ERC20 token project to GitHub and Vercel for production use.

## 📋 Prerequisites

Before deploying, ensure you have:

- **Node.js** (v18 or higher)
- **Git** installed and configured
- **MetaMask** browser extension
- **GitHub account** for repository hosting
- **Vercel account** for frontend hosting
- **Test wallets** with test ETH for testnet deployment

## 🚀 GitHub Repository Setup

### 1. Initialize Git Repository

```bash
# Initialize repository
git init

# Add all files
git add .

# Make initial commit
git commit -m "Initial commit: ERC20 token dApp with React frontend"

# Create main branch
git branch -M main

# Add remote repository (replace with your GitHub repo URL)
git remote add origin https://github.com/yourusername/your-repo-name.git

# Push to GitHub
git push -u origin main
```

### 2. Repository Configuration

**Repository Settings:**
- Set repository as Public (for free Vercel hosting)
- Add repository topics: `ethereum`, `react`, `solidity`, `defi`, `dapp`
- Enable GitHub Actions (optional)
- Configure branch protection for `main` branch

**Files to Check:**
- ✅ `.gitignore` - Ensures sensitive files are excluded
- ✅ `README.md` - Complete project documentation
- ✅ `package.json` - All dependencies properly listed

## 🔧 Environment Configuration

### 1. Create Environment File

```bash
# Copy the example file
cp .env.example .env

# Edit with your actual values
nano .env
```

### 2. Required Environment Variables

**For Frontend (Vercel):**
```env
VITE_CONTRACT_ADDRESS_SEPOLIA=your_deployed_sepolia_contract
VITE_CONTRACT_ADDRESS_GOERLI=your_deployed_goerli_contract
VITE_CONTRACT_ADDRESS_MAINNET=your_deployed_mainnet_contract
```

**For Backend (Hardhat deployment):**
```env
ALCHEMY_API_KEY=your_alchemy_api_key
PRIVATE_KEY=your_wallet_private_key
ETHERSCAN_API_KEY=your_etherscan_api_key
```

## 🏗️ Smart Contract Deployment

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend && npm install && cd ..
```

### 2. Deploy to Testnet (Sepolia)

```bash
# Deploy contract
npm run deploy:sepolia

# Verify contract on Etherscan
npm run verify:sepolia
```

**Expected Output:**
```
Contract deployed to: 0x...
Waiting for block confirmations...
Verified contract on Etherscan
```

### 3. Update Frontend Environment

After successful deployment, update your `.env` file:

```env
VITE_CONTRACT_ADDRESS_SEPOLIA=0x...  # Use actual deployed address
```

### 4. Repeat for Other Networks

```bash
# Goerli
npm run deploy:goerli
npm run verify:goerli

# Mainnet (use with caution!)
npm run deploy:mainnet
npm run verify:mainnet
```

## 🌐 Vercel Deployment

### 1. Connect GitHub to Vercel

1. **Go to [Vercel Dashboard](https://vercel.com/dashboard)**
2. **Click "New Project"**
3. **Import your GitHub repository**
4. **Configure project settings:**

   **Framework Preset:** Vite
   **Root Directory:** `./` (root)
   **Build Command:** `cd frontend && npm run build`
   **Output Directory:** `frontend/dist`
   **Install Command:** `cd frontend && npm install`

### 2. Environment Variables in Vercel

In Vercel dashboard, go to **Settings > Environment Variables** and add:

```
Name: VITE_CONTRACT_ADDRESS_SEPOLIA
Value: 0x... (your Sepolia contract address)

Name: VITE_CONTRACT_ADDRESS_MAINNET
Value: 0x... (your mainnet contract address)

Name: VITE_CONTRACT_ADDRESS_GOERLI
Value: 0x... (your Goerli contract address)
```

### 3. Deploy

1. **Click "Deploy"**
2. **Wait for build to complete**
3. **Get your deployment URL:** `https://your-app.vercel.app`

## 🧪 Testing Deployment

### 1. Test Local Build

```bash
# Build frontend
cd frontend
npm run build

# Preview build locally
npm run preview
```

### 2. Test Production Build

```bash
# Test production build
npm run build

# Should complete without errors
```

### 3. Test Contract Deployment

```bash
# Test localhost deployment
npm run deploy:local

# Test contract functionality
npm run test
```

## 📱 User Testing Workflow

### For Testnet Deployment:

1. **User visits your Vercel URL**
2. **User connects MetaMask**
3. **User switches to Sepolia network**
4. **User imports test account with test ETH**
5. **User can see token balance and info**

### Network Switching Guide:

**Sepolia Network:**
- Network Name: Sepolia
- RPC URL: https://sepolia.drpc.org
- Chain ID: 11155111
- Currency Symbol: ETH

**Goerli Network:**
- Network Name: Goerli
- RPC URL: https://goerli.drpc.org
- Chain ID: 5
- Currency Symbol: ETH

## 🛠️ Troubleshooting

### Common Issues:

**1. Build Failures:**
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
rm -rf frontend/node_modules frontend/package-lock.json
npm install
cd frontend && npm install && cd ..
```

**2. Contract Deployment Fails:**
```bash
# Check network configuration
npx hardhat run scripts/deploy.js --network sepolia --verbose

# Verify environment variables
echo $PRIVATE_KEY
echo $ALCHEMY_API_KEY
```

**3. Frontend Shows "Token Not Found":**
- Check contract address is correct
- Verify contract is deployed to correct network
- Check browser console for errors

**4. MetaMask Connection Issues:**
- Ensure user is on correct network
- Check browser console for JavaScript errors
- Verify contract ABI is correct

### Debug Commands:

```bash
# Check contract deployment status
npx hardhat run scripts/deploy.js --network sepolia --verbose

# Test contract interaction locally
npx hardhat console --network localhost

# Check environment variables
env | grep VITE_

# Build and preview locally
cd frontend && npm run build && npm run preview
```

## 📊 Monitoring & Maintenance

### 1. Monitor Contract Events

Set up monitoring for:
- Contract deployments
- Token transfers
- Admin operations

### 2. Update Dependencies

```bash
# Check for outdated packages
npm outdated

# Update packages
npm update

# Update frontend packages
cd frontend && npm update && cd ..
```

### 3. Security Considerations

- **Never commit private keys**
- **Use test wallets for development**
- **Verify contracts on Etherscan**
- **Use hardware wallets for mainnet operations**
- **Enable 2FA on all accounts**

## 🎯 Production Checklist

### Pre-Deployment:
- [ ] All tests passing
- [ ] Code reviewed and documented
- [ ] Environment variables configured
- [ ] Contract verified on Etherscan
- [ ] Frontend tested with testnet

### Post-Deployment:
- [ ] Website accessible via URL
- [ ] MetaMask connection working
- [ ] Token information displays correctly
- [ ] Balance updates in real-time
- [ ] Network switching works
- [ ] Error handling works correctly

### Documentation:
- [ ] README.md complete
- [ ] Deployment guide created
- [ ] Environment setup documented
- [ ] API documentation provided

## 🆘 Support

If you encounter issues:

1. **Check browser console** for JavaScript errors
2. **Verify network configuration** in MetaMask
3. **Confirm contract deployment** on Etherscan
4. **Check Vercel deployment logs** for build issues
5. **Review environment variables** are correctly set

## 📈 Next Steps

After successful deployment:

1. **Set up monitoring** for your contract
2. **Create user documentation** for your dApp
3. **Implement additional features** (transfer, approve, etc.)
4. **Consider audit** for mainnet deployment
5. **Plan token distribution** strategy

---

**Deployment completed! 🎉**

Your ERC20 token dApp is now live and ready for users to interact with your smart contract.
