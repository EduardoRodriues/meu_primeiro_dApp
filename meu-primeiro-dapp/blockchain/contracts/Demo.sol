// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract Demo {
    string public message = "Sua carteira MetaMask foi conectada com sucesso!";

    function sendMessage() public view returns(string memory) {
        return message;
    }
}