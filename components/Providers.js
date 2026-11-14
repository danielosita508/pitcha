"use client";

import "@pollar/react/styles.css";
import { PollarProvider } from "@pollar/react";

// Client Providers component wrapping app root with Pollar on Stellar Testnet
export default function Providers({ children }) {
  const publishableKey = process.env.NEXT_PUBLIC_POLLAR_PUBLISHABLE_KEY || "";

  return (
    <PollarProvider
      client={{
        apiKey: publishableKey,
        stellarNetwork: "testnet",
      }}
    >
      {children}
    </PollarProvider>
  );
}

