const { ethers } = require("hardhat");

const MAGICVALUE = "0x1626ba7e";

async function main() {
  const [signer, other] = await ethers.getSigners();

  console.log("signer:", await signer.getAddress());
  console.log("other :", await other.getAddress());

  const Simple1271 = await ethers.getContractFactory("Simple1271");

  let contract;
  const addr = process.env.CONTRACT_ADDR && process.env.CONTRACT_ADDR.trim();
  if (addr) {
    contract = Simple1271.attach(addr);
    console.log("Attached Simple1271 at:", addr);
  } else {
    contract = await Simple1271.deploy(signer.address);
    await contract.deployed();
    console.log("Deployed Simple1271 at:", contract.address);
  }

  const msg = "hello-erc1271";
  const msgBytes = ethers.utils.toUtf8Bytes(msg);
  const hash = ethers.utils.hashMessage(msgBytes);

  // 1) 所有者签名 - 应返回 MAGICVALUE
  const sigOwner = await signer.signMessage(msgBytes);
  const res1 = await contract.isValidSignature(hash, sigOwner);
  console.log("Owner signature valid? ", res1 === MAGICVALUE, res1);

  // 2) 非所有者签名 - 应返回 INVALID
  const sigOther = await other.signMessage(msgBytes);
  const res2 = await contract.isValidSignature(hash, sigOther);
  console.log("Other signature valid? ", res2 === MAGICVALUE, res2);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
