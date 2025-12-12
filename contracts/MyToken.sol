// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/// @title MyToken — simple ERC20 with mint, burn, pausable, and ownable
/// @notice Basic ERC20 token implementing common admin features
contract MyToken is ERC20, ERC20Burnable, Pausable, Ownable {
    uint8 private immutable _decimals;

    /// @param name_ name of the token
    /// @param symbol_ symbol of the token
    /// @param decimals_ decimals (commonly 18)
    /// @param initialSupply initial supply minted to deployer (in token units, not wei)
    constructor(
        string memory name_,
        string memory symbol_,
        uint8 decimals_,
        uint256 initialSupply
    ) ERC20(name_, symbol_) {
        _decimals = decimals_;
        if (initialSupply > 0) {
            // initialSupply is in whole tokens (not wei). convert to smallest unit.
            _mint(msg.sender, initialSupply * (10 ** uint256(decimals_)));
        }
    }

    /// @notice returns token decimals
    function decimals() public view virtual override returns (uint8) {
        return _decimals;
    }

    /// @notice pause transfers (only owner)
    function pause() external onlyOwner {
        _pause();
    }

    /// @notice unpause transfers (only owner)
    function unpause() external onlyOwner {
        _unpause();
    }

    /// @notice owner can mint tokens to an address
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }

    /// @dev override _beforeTokenTransfer to integrate Pausable
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal virtual override {
        super._beforeTokenTransfer(from, to, amount);

        require(!paused(), "MyToken: token transfer while paused");
    }
}
