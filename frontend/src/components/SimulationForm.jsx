import { useState } from "react";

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

export default function SimulationForm({ onSimulate, loading }) {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("NGN");
  const [toCurrency, setToCurrency] = useState("USD");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount) return;

    onSimulate({ amount: Number(amount), fromCurrency, toCurrency });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/5 sm:p-5"
    >
      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.85fr_0.85fr_auto] lg:items-end">
        <label className="block">
          <span className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">
            Amount
          </span>
          <input
            type="number"
            min="1"
            placeholder="250000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-2 h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-lg font-black text-slate-950 outline-none transition placeholder:text-slate-300 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
        </label>

        <CurrencySelect
          label="From"
          value={fromCurrency}
          onChange={setFromCurrency}
        />

        <CurrencySelect label="To" value={toCurrency} onChange={setToCurrency} />

        <button
          type="submit"
          disabled={loading}
          className="h-14 rounded-2xl bg-emerald-600 px-6 text-sm font-black text-white shadow-lg shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
        >
          {loading ? "Optimizing..." : "Find best route"}
        </button>
      </div>
    </form>
  );
}

function CurrencySelect({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base font-black text-slate-950 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
      >
        {currencies.map((cur) => (
          <option key={cur} value={cur}>
            {cur}
          </option>
        ))}
      </select>
    </label>
  );
}
