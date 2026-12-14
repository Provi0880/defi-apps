// SPDX-License-Identifier: MIT
pragma solidity ^0.8.39;
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract SimpleDeFiToken is ERC20 {
    constructor(uint256 initialSupply) ERC20("Simple DeFi Token", "SDT") {
        _mint(msg.sender, initialSupply);
    }
}