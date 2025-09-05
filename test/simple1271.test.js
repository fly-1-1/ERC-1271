const assert = require('assert');
const { ethers } = require('hardhat');

const MAGICVALUE = '0x1626ba7e';
const INVALID = '0xffffffff';

describe('Simple1271', function () {
  it('returns MAGICVALUE for valid owner signature', async function () {
    const [owner] = await ethers.getSigners();
    const Simple1271 = await ethers.getContractFactory('Simple1271');
    const contract = await Simple1271.deploy(owner.address);
    await contract.deployed();

    const message = 'hello-erc1271';
    const messageBytes = ethers.utils.toUtf8Bytes(message);
    const hash = ethers.utils.hashMessage(messageBytes);

    const signature = await owner.signMessage(messageBytes);

    const result = await contract.isValidSignature(hash, signature);
    assert.strictEqual(result, MAGICVALUE);
  });

  it('returns INVALID for non-owner signature', async function () {
    const [owner, other] = await ethers.getSigners();
    const Simple1271 = await ethers.getContractFactory('Simple1271');
    const contract = await Simple1271.deploy(owner.address);
    await contract.deployed();

    const message = 'hello-erc1271';
    const messageBytes = ethers.utils.toUtf8Bytes(message);
    const hash = ethers.utils.hashMessage(messageBytes);

    const signature = await other.signMessage(messageBytes);

    const result = await contract.isValidSignature(hash, signature);
    assert.strictEqual(result, INVALID);
  });
}); 
