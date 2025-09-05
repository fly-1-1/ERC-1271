const { ethers } = require('hardhat');

const MAGICVALUE = '0x1626ba7e';

async function main() {
  const [signer, other] = await ethers.getSigners();

  const Simple1271 = await ethers.getContractFactory('Simple1271');

  // 如果你已经通过 yarn deploy 部署过，可以直接把 addr 填上并用 attach
  // const addr = '0x5FbDB2315678afecb367f032d93F642f64180aa3';
  // const contract = Simple1271.attach(addr);

  // 否则，这里先部署一份演示用合约
  const contract = await Simple1271.deploy(signer.address);
  await contract.deployed();
  console.log('Deployed Simple1271 at:', contract.address);

  const msg = 'hello-erc1271';
  const msgBytes = ethers.utils.toUtf8Bytes(msg);
  const hash = ethers.utils.hashMessage(msgBytes);
  console.log('hash', hash);

  // 1) 所有者签名 - 应返回 MAGICVALUE
  const sigOwner = await signer.signMessage(msgBytes);
  const res1 = await contract.isValidSignature(hash, sigOwner);
  console.log('Owner signature valid? ', res1 === MAGICVALUE, res1);

  // 2) 非所有者签名 - 应返回 INVALID
  const sigOther = await other.signMessage(msgBytes);
  const res2 = await contract.isValidSignature(hash, sigOther);
  console.log('Other signature valid? ', res2 === MAGICVALUE, res2);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}); 
