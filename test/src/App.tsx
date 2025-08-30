import React, { useState } from "react";

export default function App() {
  const RATE = 100000;

  // state ها
  const [dollar, setDollar] = useState<number | "">("");
  const [rial, setRial] = useState<number | "">("");

  // تبدیل دلار به ریال
  const handleDollarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = +e.target.value;
    setDollar(isNaN(value) ? "" : value);
    setRial(isNaN(value) ? "" : value * RATE);
  };

  // تبدیل ریال به دلار
  const handleRialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = +e.target.value;
    setRial(isNaN(value) ? "" : value);
    setDollar(isNaN(value) ? "" : value / RATE);
  };
  return (
    <div
      style={{
        fontFamily: "sans-serif",
      }}
    >
      <h2>💵 Currency Converter</h2>

      <div style={{ marginBottom: "15px" }}>
        <label>Rial (ریال): </label>
        <input
          type="number"
          value={rial}
          onChange={handleRialChange}
          placeholder="مقدار ریال وارد کنید"
        />
      </div>

      <div>
        <label>Dollar ($): </label>
        <input
          type="number"
          value={dollar}
          onChange={handleDollarChange}
          placeholder="Enter amount in $"
        />
      </div>
    </div>
  );
}
