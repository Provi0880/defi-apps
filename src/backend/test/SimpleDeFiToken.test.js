import { expect } from "chai";
import { network } from "hardhat";
import { toWei, fromWei } from "./Utils.js";

describe("SimpleDeFiToken", () => {
    let ethers;
    let deployer, addr1, addr2, token;
    beforeEach(async () => {
        const connection = await network.create();
        ethers = connection.ethers;

        [deployer, addr1, addr2] = await ethers.getSigners();
        const tokenContractFactory = await ethers.getContractFactory("SimpleDeFiToken");
        token = await tokenContractFactory.deploy(toWei("1000000"));
        await token.waitForDeployment();
    });
    it("should have correct name and symbol", async () => {
        expect(await token.name()).to.equal("Simple DeFi Token");
        expect(await token.symbol()).to.equal("SDT");
        expect(await token.totalSupply()).to.equal(toWei("1000000"));
    });    
});
