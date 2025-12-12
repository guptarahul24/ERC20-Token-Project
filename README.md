# ERC20 Token dApp

A modern, full-stack decentralized application for managing ERC20 tokens built with React, Vite, Hardhat, and Ethers.js.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Solidity](https://img.shields.io/badge/solidity-%3E%3D0.8.20-blue.svg)
![React](https://img.shields.io/badge/React-19.2.0-blue.svg)
![Vite](https://img.shields.io/badge/Vite-7.2.4-yellow.svg)

## 🚀 Features

- **Modern Frontend**: Built with React 19 and Vite for fast development and optimized builds
- **Blockchain Integration**: Ethers.js for seamless Ethereum interaction
- **Smart Contract**: ERC20 token with OpenZeppelin standards
- **Responsive Design**: Tailwind CSS for beautiful, mobile-first UI
- **Wallet Integration**: MetaMask support with automatic connection
- **Multi-network Support**: Configurable for localhost, testnets, and mainnet
- **Real-time Data**: Live token balance and contract information
- **Production Ready**: Optimized for Vercel deployment

## 🛠️ Tech Stack

### Frontend
- **React 19.2.0** - Modern React with hooks
- **Vite 7.2.4** - Fast build tool and dev server
- **Ethers.js 6.12.0** - Ethereum blockchain interaction
- **Tailwind CSS 4.1.17** - Utility-first CSS framework
- **Vite Plugin React** - React integration for Vite

### Backend
- **Hardhat 2.22.7** - Ethereum development environment
- **Solidity 0.8.20** - Smart contract programming language
- **OpenZeppelin 4.9.3** - Secure smart contract library
- **Chai 4.3.7** - Testing framework

## 📦 Project Structure

```
erc20-token-project/
├── contracts/           # Smart contracts
│   └── MyToken.sol     # ERC20 token contract
├── frontend/           # React frontend
│   ├── src/
│   │   ├── App.jsx     # Main application component
│   │   ├── main.jsx    # Application entry point
│   │   ├── index.css   # Global styles
│   │   └── MyTokenABI.json  # Contract ABI
│   ├── public/         # Static assets
│   └── package.json    # Frontend dependencies
├── scripts/            # Hardhat scripts
│   └── deploy.js       # Deployment script
├── test/              # Smart contract tests
├── artifacts/         # Compiled contract artifacts
├── cache/             # Hardhat cache
└── package.json       # Root dependencies
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MetaMask** browser extension
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd erc20-token-project
   ```

2. **Install root dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

### Development

1. **Start the local blockchain**
   ```bash
   npm run node
   ```

2. **In a new terminal, compile and deploy contracts**
   ```bash
   npm run compile
   npm run deploy:local
   ```

3. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

5. **Connect MetaMask**
   - Add a new network in MetaMask (Localhost 8545)
   - Import one of the test accounts from the Hardhat terminal
   - Connect your wallet to the dApp

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Frontend
VITE_CONTRACT_ADDRESS_LOCALHOST=0x5FbDB2315678afecb367f032d93F642f64180aa3
VITE_CONTRACT_ADDRESS_SEPOLIA=your_sepolia_contract_address
VITE_CONTRACT_ADDRESS_MAINNET=your_mainnet_contract_address

# Hardhat
ALCHEMY_API_KEY=your_alchemy_api_key
INFURA_API_KEY=your_infura_api_key
PRIVATE_KEY=your_wallet_private_key
```

### Contract Deployment

#### Localhost
```bash
npm run deploy:local
```

#### Testnets
```bash
# Sepolia
npx hardhat run scripts/deploy.js --network sepolia

# Goerli
npx hardhat run scripts/deploy.js --network goerli
```

#### Mainnet
```bash
npx hardhat run scripts/deploy.js --network mainnet
```

## 🧪 Testing

### Smart Contract Tests
```bash
npm run test
```

### Run tests with coverage
```bash
npx hardhat coverage
```

## 📱 Usage

1. **Connect Wallet**: Click "Connect Wallet" and approve MetaMask connection
2. **View Token Info**: See token name, symbol, total supply, and contract address
3. **Check Balance**: View your token balance in real-time
4. **Network Info**: See current network and connection status

## 🚀 Deployment

### Vercel Deployment

The project is optimized for Vercel deployment:

1. **Connect to Vercel**
   - Push code to GitHub
   - Connect repository to Vercel
   - Configure environment variables

2. **Environment Variables in Vercel**
   ```
   VITE_CONTRACT_ADDRESS_SEPOLIA=your_sepolia_contract
   VITE_CONTRACT_ADDRESS_MAINNET=your_mainnet_contract
   ```

3. **Deploy**
   ```bash
   # Frontend build
   cd frontend
   npm run build
   
   # Deploy to Vercel
   npx vercel
   ```

### GitHub Repository Setup

1. **Initialize repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Repository settings**
   - Enable GitHub Actions (optional)
   - Configure branch protection
   - Add repository topics: `ethereum`, `react`, `solidity`, `defi`

## 🔗 Smart Contract

### MyToken.sol Features

- **ERC20 Standard**: Implements OpenZeppelin ERC20
- **Burnable**: Tokens can be burned by holders
- **Ownable**: Admin-controlled minting
- **Pausable**: Emergency pause functionality
- **SafeMath**: Automatic overflow protection (Solidity 0.8+)

### Contract Functions

- `name()` - Get token name
- `symbol()` - Get token symbol
- `decimals()` - Get decimal places
- `totalSupply()` - Get total token supply
- `balanceOf(address)` - Get account balance
- `transfer(address, uint256)` - Transfer tokens
- `approve(address, uint256)` - Approve spending
- `transferFrom(address, address, uint256)` - Transfer from approved address

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit changes** (`git commit -m 'Add amazing feature'`)
4. **Push to branch** (`git push origin feature/amazing-feature`)
5. **Open Pull Request**

### Development Guidelines

- Follow ESLint configuration
- Write tests for new features
- Update documentation
- Use meaningful commit messages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Issues**: Report bugs and request features via GitHub Issues
- **Discussions**: Use GitHub Discussions for questions
- **Documentation**: Check inline code comments for technical details

## 🙏 Acknowledgments

- [OpenZeppelin](https://openzeppelin.com/) for secure smart contract libraries
- [Vite](https://vitejs.dev/) for the amazing build tool
- [React](https://reactjs.org/) for the UI framework
- [Tailwind CSS](https://tailwindcss.com/) for the styling system
- [Hardhat](https://hardhat.org/) for the development environment

## 📊 Project Status

- ✅ Local development setup
- ✅ Smart contract implementation
- ✅ Frontend React application
- ✅ MetaMask integration
- ✅ Testing suite
- 🚀 Vercel deployment ready
- 🚀 GitHub repository ready

---

**Built with ❤️ for the Ethereum community**
