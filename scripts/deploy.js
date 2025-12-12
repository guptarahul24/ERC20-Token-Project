
import hardhat from "hardhat";
const { ethers } = hardhat;
import fs from "fs";
import path from "path";

async function main() {
  console.log("🚀 Starting ERC20 Token Deployment...\n");

  const [deployer] = await ethers.getSigners();
  console.log("📍 Deploying with account:", deployer.address);
  console.log("💰 Account balance:", ethers.formatEther(await deployer.provider.getBalance(deployer.address)), "ETH");
  console.log("");

  // Token parameters
  const name = "MyToken";
  const symbol = "MTK";
  const decimals = 18;
  const initialSupply = 1000; // Whole tokens (contract applies decimals)

  console.log("🔧 Token Configuration:");
  console.log(`   Name: ${name}`);
  console.log(`   Symbol: ${symbol}`);
  console.log(`   Decimals: ${decimals}`);
  console.log(`   Initial Supply: ${initialSupply} tokens`);
  console.log("");

  try {
    const MyToken = await ethers.getContractFactory("MyToken");
    console.log("⏳ Deploying contract...");

    const token = await MyToken.deploy(name, symbol, decimals, initialSupply);
    await token.waitForDeployment();

    const tokenAddress = await token.getAddress();

    console.log("✅ Contract deployed successfully!");
    console.log(`📍 Contract Address: ${tokenAddress}`);
    console.log("");

    // Save deployment address to file
    const deploymentData = {
      address: tokenAddress,
      network: "localhost",
      deployer: deployer.address,
      tokenName: name,
      tokenSymbol: symbol,
      tokenDecimals: decimals,
      initialSupply: initialSupply,
      deployedAt: new Date().toISOString()
    };

    const deploymentPath = path.join(process.cwd(), "deployment-address.json");
    fs.writeFileSync(deploymentPath, JSON.stringify(deploymentData, null, 2));

    console.log("💾 Deployment address saved to deployment-address.json\n");

    // Verification info
    console.log("🔍 Verifying deployment...");

    const balance = await token.balanceOf(deployer.address);
    const totalSupply = await token.totalSupply();
    const owner = await token.owner();

    console.log("📊 Contract Details:");
    console.log(`   Owner: ${owner}`);
    console.log(`   Total Supply: ${ethers.formatUnits(totalSupply, decimals)} ${symbol}`);
    console.log(`   Deployer Balance: ${ethers.formatUnits(balance, decimals)} ${symbol}`);
    console.log(`   Token Name: ${await token.name()}`);
    console.log(`   Token Symbol: ${await token.symbol()}`);
    console.log(`   Token Decimals: ${await token.decimals()}`);
    console.log("");

    console.log("🎉 Deployment completed successfully!\n");
    console.log("📋 Next steps:");
    console.log("1. Copy the contract address above");
    console.log("2. Your React frontend will automatically load it via deployment-address.json\n");

  } catch (error) {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  }
}

main().catch((error) => {
  console.error("💥 Script error:", error);
  process.exit(1);
});

