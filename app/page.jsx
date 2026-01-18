"use client";
import { useState } from "react";

export default function Home() {
  const [result, setResult] = useState(null);

  const login = async () => {
    try {
      const credential = await window.Pi.authenticate(["username"], {
        onIncompletePaymentFound: () => {},
      });

      const res = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({ error: err.message });
    }
  };

  const checkApiKey = async () => {
    const res = await fetch("/api/me");
    const data = await res.json();
    setResult(data);
  };

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>PiSDK UI 完全版</h1>

      <button
        onClick={login}
        style={{
          padding: "10px 20px",
          background: "#ffcc00",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
          marginRight: 10,
        }}
      >
        Pi Login
      </button>

      <button
        onClick={checkApiKey}
        style={{
          padding: "10px 20px",
          background: "#00aaff",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
        }}
      >
        API Key チェック
      </button>

      <pre style={{ marginTop: 30, background: "#eee", padding: 20 }}>
        {result ? JSON.stringify(result, null, 2) : "結果がここに表示されます"}
      </pre>

      <script src="https://sdk.minepi.com/pi-sdk.js"></script>
    </div>
  );
}