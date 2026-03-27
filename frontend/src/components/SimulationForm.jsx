import { useState } from "react";

export default function SimulationForm({ onSimulate, loading }) {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("NGN");
  const [toCurrency, setToCurrency] = useState("USD");

  const currencies = [
    "NGN",
    "USD",
    "EUR",
    "GBP",
    "CAD",
    "AUD",
    "JPY",
    "CHF",
    "CNY",
    "ZAR",
    "KES",
    "GHS",
    "AED",
    "SAR",
    "INR",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount) return;

    onSimulate({ amount: Number(amount), fromCurrency, toCurrency });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-amber-50 p-6 rounded-xl shadow-md flex flex-col md:flex-row gap-4 justify-center items-center mb-6">
      {/* Amount Input */}
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border p-3 rounded-lg w-40 focus:ring-2 focus:ring-indigo-500 outline-none"
      />

      <select
        value={fromCurrency}
        onChange={(e) => setFromCurrency(e.target.value)}
        className="border p-3 rounded-lg w-32 focus:ring-2 focus:ring-indigo-500 outline-none">
        {currencies.map((cur) => (
          <option key={cur} value={cur}>
            {cur}
          </option>
        ))}
      </select>

      <select
        value={toCurrency}
        onChange={(e) => setToCurrency(e.target.value)}
        className="border p-3 rounded-lg w-32 focus:ring-2 focus:ring-indigo-500 outline-none">
        {currencies.map((cur) => (
          <option key={cur} value={cur}>
            {cur}
          </option>
        ))}
      </select>

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-400 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition">
        {loading ? "Optimizing..." : "Find Best Route"}
      </button>
    </form>
  );
}
