// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {ChainLockedScript} from "script/ChainLocked.s.sol";
import {ChainLocked} from "src/ChainLocked.sol";

contract ChainLockedTest is Test {
    ChainLockedScript deployer;
    ChainLocked chainLocked;

    function setUp() public {
        chainLocked = deployer.run();
    }
}
