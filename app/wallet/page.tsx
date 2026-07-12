"use client";

import { useEffect, useRef, useState } from "react";
import { W3SSdk } from "@circle-fin/w3s-pw-web-sdk";

const appId = process.env.NEXT_PUBLIC_CIRCLE_APP_ID as string;

export default function WalletPage() {
  const sdkRef = useRef<W3SSdk | null>(null);
// SDK
  const [sdkReady, setSdkReady] = useState(false);
  const [deviceId, setDeviceId] = useState("");
  // Status
  const [status, setStatus] = useState("Ready");
const [isError, setIsError] = useState(false);
// User
const [userId, setUserId] = useState("");
const [userToken, setUserToken] = useState("");
const [encryptionKey, setEncryptionKey] = useState("");
// Wallet
const [walletAddress, setWalletAddress] = useState("");
const [walletId, setWalletId] = useState("");
const [challengeId, setChallengeId] = useState("");
// Balances
const [balances, setBalances] = useState<any[]>([]);

const [recipientAddress, setRecipientAddress] = useState("");
const [sendAmount, setSendAmount] = useState("");

const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    const initializeSdk = async () => {
      try {
        const sdk = new W3SSdk({
          appSettings: {
            appId,
          },
        });

        sdkRef.current = sdk;
        setSdkReady(true);

        console.log("✅ Circle SDK initialized");
      } catch (error) {
        console.error("SDK initialization failed:", error);
      }
    };

    initializeSdk();
  }, []);
  
  useEffect(() => {
  const getDeviceId = async () => {
    if (!sdkRef.current) return;

    try {
      const cached = localStorage.getItem("deviceId");

      if (cached) {
        setDeviceId(cached);
        return;
      }

      const id = await sdkRef.current.getDeviceId();

      localStorage.setItem("deviceId", id);

      setDeviceId(id);

      console.log("Device ID:", id);
    } catch (error) {
      console.error("Failed to get Device ID:", error);
    }
  };

  if (sdkReady) {
    getDeviceId();
  }
}, [sdkReady]);
useEffect(() => {
  const authenticateUser = async () => {
    if (!sdkRef.current) return;

    if (!userToken || !encryptionKey) return;

    try {
      await sdkRef.current.setAuthentication({
        userToken,
        encryptionKey,
      });

      setStatus("✅ User authenticated!");

await createWallet();
    } catch (error) {
      console.error("Authentication failed:", error);
      setIsError(true);
      setStatus("Failed to authenticate user.");
    }
  };

  authenticateUser();
}, [userToken, encryptionKey]);
const createUser = async () => {
  if (!userId.trim()) {
    setIsError(true);
    setStatus("Please enter a User ID.");
    return;
  }

  try {
    setIsError(false);
    setStatus("Creating user...");

    const response = await fetch("/api/endpoints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "createUser",
        userId,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
  console.log("Create user response:", data);

  // If the user already exists, continue to get the token
  if (
    JSON.stringify(data).toLowerCase().includes("already")
  ) {
    setStatus("User already exists. Getting user token...");
    await getUserToken();
    return;
  }

  setIsError(true);
  setStatus(
    data.error ||
      data.message ||
      "Failed to create user."
  );
  return;
}

    setStatus("✅ User created successfully! Getting user token...");

await getUserToken();
  } catch (error) {
    console.error(error);
    setIsError(true);
    setStatus("Something went wrong.");
  }
};

const getUserToken = async () => {
  try {
    const response = await fetch("/api/endpoints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "getUserToken",
        userId,
      }),
    });
    
    const data = await response.json();

    if (!response.ok) {
      setIsError(true);
      setStatus(data.error || "Failed to get user token.");
      return;
    }

    setUserToken(data.userToken);
setEncryptionKey(data.encryptionKey);

setStatus("✅ User token received!");
  } catch (error) {
    console.error(error);
    setIsError(true);
    setStatus("Failed to get user token.");
  }
};

const createWallet = async () => {
  try {
    setStatus("Creating wallet...");

    const response = await fetch("/api/endpoints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  action: "initializeUser",
  userToken,
  accountType: "SCA",
  blockchains: ["ARC-TESTNET"],
}),
    });

    const data = await response.json();
    console.log("List Wallets Response:", data);

if (!response.ok) {
  console.log("Full Circle Error:", data);
  console.log("Create Wallet Error:", data);

  const errorText = JSON.stringify(data).toLowerCase();

  if (data.code === 155106) {
    setIsError(false);
    setStatus("User already initialized. Loading wallet...");
    await listWallets();
    return;
  }

  setIsError(true);

  setStatus(
    data.error ||
    data.message ||
    JSON.stringify(data)
  );

  return;
}

    console.log("Wallet response:", data);

const challengeId = data.challengeId;

setChallengeId(challengeId);

setStatus("Opening Circle Wallet...");

if (!sdkRef.current) {
  setIsError(true);
  setStatus("Circle SDK not initialized.");
  return;
}

sdkRef.current.execute(challengeId, async (error, result) => {
  if (error) {
    console.error("Circle SDK Error:", error);

    setIsError(true);
    setStatus(error.message || "Challenge failed.");

    return;
  }

  console.log("Circle Result:", result);

setStatus("✅ Wallet created successfully!");

await listWallets();
});
  } catch (error) {
    console.error(error);
    setIsError(true);
    setStatus("Failed to create wallet.");
  }
};

const initializeUser = async () => {
  if (!sdkRef.current) {
    setIsError(true);
    setStatus("SDK not initialized.");
    return;
  }

  if (!userToken || !encryptionKey) {
  setIsError(true);
  setStatus("Missing user token or encryption key.");
  return;
}

  try {
    setStatus("Initializing user...");

    await sdkRef.current.setAuthentication({
  userToken,
  encryptionKey,
});

    setStatus("✅ User initialized successfully!");
  } catch (error) {
    console.error(error);
    setIsError(true);
    setStatus("Failed to initialize user.");
  }
};

const getTokenBalance = async (walletId: string) => {
  try {
    setStatus("Loading balance...");

    const response = await fetch("/api/endpoints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "getTokenBalance",
        userToken,
        walletId,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setIsError(true);
      setStatus(data.error || "Failed to load balance.");
      return;
    }

    console.log("Balance Response:", data);

    setBalances(data.tokenBalances || []);

    setStatus("✅ Balance loaded!");
  } catch (error) {
    console.error(error);
    setIsError(true);
    setStatus("Failed to load balance.");
  }
};

const getTransactionHistory = async (walletId: string) => {
  try {
    setStatus("Loading transaction history...");

    const response = await fetch("/api/endpoints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "getTransactionHistory",
        userToken,
        walletId,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(data);
      return;
    }

    console.log("Transaction History:", data);

    setTransactions(data.transactions || []);
  } catch (error) {
    console.error(error);
  }
};

const listWallets = async () => {
  console.log("listWallets() called");
  try {
    setStatus("Loading wallets...");

    const response = await fetch("/api/endpoints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "listWallets",
        userToken,
      }),
    });
    

    const data = await response.json();

    if (!response.ok) {
      setIsError(true);
      setStatus(data.error || "Failed to load wallets.");
      return;
    }

    console.log("Wallets:", data);

    if (data.wallets && data.wallets.length > 0) {
      const wallet = data.wallets[0];

      setWalletId(wallet.id);
setWalletAddress(wallet.address);

console.log("Wallet ID:", wallet.id);
console.log("Wallet Address:", wallet.address);

setStatus("✅ Wallet loaded!");

await getTokenBalance(wallet.id);
await getTransactionHistory(wallet.id);
    } else {
      setStatus("No wallets found.");
    }
  } catch (error) {
    console.error(error);
    setIsError(true);
    setStatus("Failed to load wallets.");
  }
};
const sendTransaction = async () => {
  if (!recipientAddress || !sendAmount) {
    setIsError(true);
    setStatus("Please enter a recipient address and amount.");
    return;
  }

  try {
    setIsError(false);
    setStatus("Preparing transaction...");

    const response = await fetch("/api/endpoints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "sendTransaction",
        userToken,
        walletId,
        destinationAddress: recipientAddress,
        amount: sendAmount,
        tokenId: balances.find(
  (t: any) =>
    t.token.symbol === "USDC" && t.token.isNative
)?.token.id,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Send Transaction Error:", data);
console.log("Full response:", data);
console.log("Response status:", response.status);

      setIsError(true);
      setStatus(data.message || data.error || "Transaction failed.");

      return;
    }

    const challengeId = data.challengeId;

    setStatus("Waiting for approval...");

    if (!sdkRef.current) {
      setIsError(true);
      setStatus("Circle SDK not initialized.");
      return;
    }

    sdkRef.current.execute(challengeId, (error, result) => {
      if (error) {
        console.error(error);
        setIsError(true);
        setStatus(error.message || "Transaction rejected.");
        return;
      }

      console.log("Transaction Result:", result);

      setStatus("✅ Transaction sent successfully!");

      // Refresh balances after a successful transaction
      getTokenBalance(walletId);
    });
  } catch (error) {
    console.error(error);
    setIsError(true);
    setStatus("Failed to send transaction.");
  }
};

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center w-full max-w-lg">
        <h1 className="text-4xl font-bold text-white">
          Circle Wallet
        </h1>

        <p className="mt-4 text-slate-400">
          StableFlow Wallet Integration
        </p>

        <div className="mt-6">
          <p
            className={`font-semibold ${
              sdkReady ? "text-green-400" : "text-yellow-400"
            }`}
          >
            {sdkReady ? "SDK Ready ✅" : "Initializing SDK..."}
          </p>
        </div>
        {deviceId && (
  <p className="mt-3 break-all text-sm text-slate-400">
    Device ID: {deviceId}
  </p>
)}
<input
  type="text"
  placeholder="Enter User ID"
  value={userId}
  onChange={(e) => setUserId(e.target.value)}
  className="mt-6 w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
 />

        <button
  onClick={createUser}
  className="mt-8 w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition"
>
  Create Circle User
</button>
<p
  className={`mt-4 ${
    isError ? "text-red-400" : "text-green-400"
  }`}
>
  {status}
</p>
{walletAddress && (
  <div className="mt-6 rounded-xl bg-slate-800 p-4 text-left">
    <p className="text-sm text-slate-400">Wallet Address</p>

    <p className="mt-2 break-all text-green-400 font-mono">
      {walletAddress}
    </p>

    <p className="mt-4 text-sm text-slate-400">Wallet ID</p>

    <p className="mt-2 break-all text-blue-400 font-mono">
      {walletId}
    </p>
  </div>
)}
{walletAddress && (
  <div className="mt-6 rounded-2xl border border-slate-700 bg-slate-800 p-6">
    <h2 className="mb-4 text-xl font-bold text-white">
      Wallet Balance
    </h2>

    {balances.length === 0 ? (
      <div className="rounded-xl bg-slate-900 p-4 text-center">
        <p className="text-slate-400">
          No tokens found in this wallet.
        </p>

        <p className="mt-2 text-sm text-slate-500">
          Fund your ARC Testnet wallet to see balances here.
        </p>
        <button
  onClick={() => getTokenBalance(walletId)}
  className="mt-4 w-full rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition"
>
  Refresh Balance
</button>
      </div>
    ) : (
      balances.map((token: any) => (
        <div
          key={token.token?.id}
          className="mb-4 rounded-xl bg-slate-900 p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-white">
  {token.token?.symbol}
  {token.token?.isNative ? " (Native)" : ""}
</p>
              <p className="text-sm text-slate-400">
  {token.token?.name}
  {!token.token?.isNative && token.token?.standard
    ? ` (${token.token.standard})`
    : ""}
</p>
            </div>

            <div className="text-right">
              <p className="text-xl font-bold text-green-400">
                {token.amount}
              </p>
            </div>
          </div>
        </div>
      ))
    )}
    {walletAddress && (
  <div className="mt-6 rounded-2xl border border-slate-700 bg-slate-800 p-6">
    <h2 className="mb-4 text-xl font-bold text-white">
      Send Tokens
    </h2>

    <input
      type="text"
      placeholder="Recipient Address"
      value={recipientAddress}
      onChange={(e) => setRecipientAddress(e.target.value)}
      className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
    />

    <input
      type="number"
      placeholder="Amount"
      value={sendAmount}
      onChange={(e) => setSendAmount(e.target.value)}
      className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
    />

    <button
  onClick={sendTransaction}
  className="w-full rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 transition"
>
  Send
</button>
  </div>
)}
<div className="mt-6 rounded-2xl border border-slate-700 bg-slate-800 p-6">
  <h2 className="mb-4 text-xl font-bold text-white">
    Transaction History
  </h2>

  {transactions.length === 0 ? (
    <p className="text-slate-400">
      No transactions found.
    </p>
  ) : (
    transactions.map((tx: any) => (
      <div
        key={tx.id}
        className="mb-4 rounded-xl bg-slate-900 p-4"
      >
        <p className="text-green-400 font-semibold">
          {tx.state}
        </p>

        <p className="text-white text-sm break-all">
          {tx.destinationAddress}
        </p>

        <p className="text-slate-400">
          {tx.amounts?.join(", ")}
        </p>
      </div>
    ))
  )}
</div>
  </div>
)}
      </div>
    </main>
  );
}