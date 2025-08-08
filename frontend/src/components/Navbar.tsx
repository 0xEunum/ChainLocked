import { ConnectButton } from "@rainbow-me/rainbowkit";
import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-between">
      <div>
        <ConnectButton />
      </div>
    </div>
  );
};

export default Navbar;
