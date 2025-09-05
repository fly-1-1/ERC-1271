const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  const Simple1271 = await ethers.getContractFactory("Simple1271");
  const contract = await Simple1271.deploy(deployer.address);
  await contract.deployed();
  console.log("Simple1271 deployed to:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
