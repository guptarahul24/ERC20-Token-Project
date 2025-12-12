import { expect } from "chai";
import hardhat from "hardhat";

const { ethers } = hardhat;

describe("MyToken", function () {
  let MyToken, token, owner, addr1, addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();

    MyToken = await ethers.getContractFactory("MyToken");
    token = await MyToken.deploy("MyToken", "MTK", 18, 1000);
    await token.waitForDeployment();
  });

  it("has correct name, symbol, decimals", async function () {
    expect(await token.name()).to.equal("MyToken");
    expect(await token.symbol()).to.equal("MTK");
    expect(await token.decimals()).to.equal(18);
  });

  it("assigns initial supply to deployer", async function () {
    const balance = await token.balanceOf(owner.address);
    expect(balance).to.equal(ethers.parseUnits("1000", 18));
  });

  it("allows transfer between accounts", async function () {
    await token.transfer(addr1.address, ethers.parseUnits("10", 18));
    expect(await token.balanceOf(addr1.address)).to.equal(
      ethers.parseUnits("10", 18)
    );
  });

  it("owner can mint", async function () {
    await token.mint(addr1.address, ethers.parseUnits("500", 18));
    expect(await token.balanceOf(addr1.address)).to.equal(
      ethers.parseUnits("500", 18)
    );
  });

  it("non-owner cannot mint", async function () {
    await expect(
      token.connect(addr1).mint(addr1.address, ethers.parseUnits("1", 18))
    ).to.be.revertedWith("Ownable: caller is not the owner");
  });

  it("burns correctly", async function () {
    await token.burn(ethers.parseUnits("10", 18));
    expect(await token.balanceOf(owner.address)).to.equal(
      ethers.parseUnits("990", 18)
    );
  });

  it("pauses and unpauses transfers", async function () {
    await token.pause();
    await expect(
      token.transfer(addr1.address, ethers.parseUnits("1", 18))
    ).to.be.revertedWith("MyToken: token transfer while paused");

    await token.unpause();
    await token.transfer(addr1.address, ethers.parseUnits("1", 18));
    expect(await token.balanceOf(addr1.address)).to.equal(
      ethers.parseUnits("1", 18)
    );
  });
});
