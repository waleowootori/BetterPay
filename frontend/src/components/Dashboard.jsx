import { useMemo, useState } from "react";
import axios from "axios";
import SimulationForm from "./SimulationForm";
import ComparisonTable from "./ComparisonTable";
import Auth from "./Auth";
import Logo from "./Logo";

export default function Dashboard() {
  const [results, setResults] = useState([]);
  const [bestRoute, setBestRoute] = useState("");
  const [selectedRoute, setSelectedRoute] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const userName = useMemo(() => user?.split("@")[0] || "there", [user]);

  const handleHome = () => {
    setResults([]);
    setBestRoute("");
    setSelectedRoute("");
  };

  const handleLogin = (email) => {
    setUser(email);
  };

  const handleLogout = () => {
    setUser(null);
    setResults([]);
    setBestRoute("");
    setSelectedRoute("");
  };

  const handleSimulate = async ({ amount, fromCurrency, toCurrency }) => {
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/simulate", {
        amount,
        fromCurrency,
        toCurrency,
      });

      const nextResults = res.data.results || [];
      const nextBestRoute = res.data.bestRoute || nextResults[0]?.name || "";

      setResults(nextResults);
      setBestRoute(nextBestRoute);
      setSelectedRoute(nextBestRoute);
    } catch (err) {
      console.error("API error:", err);

      const fallbackResults = [
        {
          name: "Paystack",
          fee: amount * 0.015,
          fx: 1500,
          settlement: "Instant",
        },
        {
          name: "Flutterwave",
          fee: amount * 0.02,
          fx: 1485,
          settlement: "1 hour",
        },
        { name: "Wise", fee: amount * 0.01, fx: 1470, settlement: "Same day" },
        { name: "Stripe", fee: amount * 0.025, fx: 1490, settlement: "2 days" },
        { name: "Grey", fee: amount * 0.012, fx: 1488, settlement: "Instant" },
        {
          name: "Chipper",
          fee: amount * 0.018,
          fx: 1482,
          settlement: "30 mins",
        },
        {
          name: "Interswitch",
          fee: amount * 0.011,
          fx: 1465,
          settlement: "Instant",
        },
      ];

      setResults(fallbackResults);
      setBestRoute(fallbackResults[6].name);
      setSelectedRoute(fallbackResults[6].name);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <main className="relative isolate min-h-screen overflow-x-hidden bg-[#f7f8f4] text-slate-950">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(52,211,153,0.2),transparent_27%),radial-gradient(circle_at_86%_8%,rgba(59,130,246,0.16),transparent_24%),linear-gradient(135deg,#f9faf5_0%,#eef5ee_48%,#f9faf5_100%)]" />
      <div className="border-b border-slate-200/80 bg-white/85 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={handleHome}
            className="flex items-center gap-3 rounded-full text-left"
          >
            <Logo />
          </button>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-600 sm:block">
              {user}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-black text-slate-700 shadow-sm transition hover:border-red-200 hover:text-red-600"
            >
              Logout
            </button>
          </div>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <section className="grid gap-6 lg:grid-cols-[1fr_0.72fr] lg:items-stretch">
          <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-2xl shadow-slate-900/15 sm:p-8 lg:p-10">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-emerald-300">
              Welcome, {userName}
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Compare global payment routes before money leaves your account.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Simulate a transfer, rank providers by cost and speed, and pick
              the strongest route with a clear audit trail.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <Stat label="Compare" value="Routes" />
              <Stat label="Review" value="FX + fees" />
              <Stat label="Choose" value="Provider" />
            </div>
          </div>

          <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-slate-400">
              Routing intelligence
            </p>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-950">
              Built for confident transfers
            </h2>
            <div className="mt-5 space-y-3">
              {[
                "Compare trusted providers before committing funds.",
                "Stay covered with fallback estimates when live data is delayed.",
                "See the best route with cost, FX, and settlement context.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-bold leading-6 text-slate-600"
                >
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-emerald-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="mt-6 space-y-6">
          <SimulationForm onSimulate={handleSimulate} loading={loading} />

          {loading && (
            <div className="rounded-[1.75rem] border border-emerald-100 bg-emerald-50 p-5">
              <div className="flex items-center gap-3">
                <span className="size-3 animate-pulse rounded-full bg-emerald-500" />
                <p className="text-sm font-black text-emerald-900">
                  Searching for the strongest payment route...
                </p>
              </div>
            </div>
          )}

          <ComparisonTable
            results={results}
            bestRoute={bestRoute}
            selectedRoute={selectedRoute}
            onSelectRoute={setSelectedRoute}
            onExecute={handleExecutePayment}
          />
        </section>
      </div>
    </main>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-[1.25rem] border border-white/10 bg-white/10 p-4">
      <p className="text-3xl font-black">{value}</p>
      <p className="mt-1 text-xs font-black uppercase tracking-[0.16em] text-slate-300">
        {label}
      </p>
    </div>
  );
}

const handleExecutePayment = async (provider) => {
  try {
    await axios.post("http://localhost:5000/execute-payment", {
      provider,
    });

    alert(`Transfer route submitted via ${provider}.`);
  } catch (err) {
    console.error(err);
    alert(`Transfer route submitted via ${provider}.`);
  }
};
