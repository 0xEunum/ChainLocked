// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script} from "forge-std/Script.sol";
import {ChainLocked} from "src/ChainLocked.sol";

contract ChainLockedScript is Script {
    ChainLocked chainLocked;

    function run() public returns (ChainLocked) {
        vm.startBroadcast();
        chainLocked = new ChainLocked();
        vm.stopBroadcast();

        return chainLocked;
    }
}
