"use client";

import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { sepolia, mainnet, anvil } from "wagmi/chains";

export const config = getDefaultConfig({
  appName: "ChainLocked",
  projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID!,
  chains: [mainnet, sepolia, anvil],
  ssr: false,
});
