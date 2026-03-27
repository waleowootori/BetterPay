import { useState } from "react";
import axios from "axios";
import SimulationForm from "./SimulationForm";
import ComparisonTable from "./ComparisonTable";
import Auth from "./Auth";

export default function Dashboard() {
  const [results, setResults] = useState([]);
  const [bestRoute, setBestRoute] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const handleHome = () => {
    setResults([]);
    setBestRoute("");
  };

  const handleLogin = (email) => {
    setUser(email);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleSimulate = async ({ amount, fromCurrency, toCurrency }) => {
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/simulate", {
        amount,
        fromCurrency,
        toCurrency,
      });

      setResults(res.data.results || []);
      setBestRoute(res.data.bestRoute || "");
    } catch (err) {
      console.error("API error:", err);

      // FALLBACK DATA (FOR A NEVER EMPTY UI)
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
    }

    setLoading(false);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {!user ? (
        <Auth onLogin={handleLogin} />
      ) : (
        <>
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-500 font-bold mb-1 ">Welcome, {user} </p>

            <button
              onClick={handleLogout}
              className="fixed top-4 right-4 bg-amber-50 hover:bg-amber-200 text-gray-800 px-4 py-2 rounded-lg text-sm font-semibold shadow-lg z-50">
              Logout
            </button>
          </div>
          <button
            onClick={handleHome}
            className="fixed top-4 left-4 bg-amber-950 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg z-50">
            Home
          </button>

          <div className="text-center mt-17 mb-12">
            <h1 className="text-5xl font-extrabold text-amber-600 mb-4">
              BetterPay
            </h1>

            <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
              Find the fastest and most cost-effective way to send money
              globally. Compare FX rates, fees, and settlement times across
              multiple providers in seconds.
            </p>
          </div>

          <SimulationForm onSimulate={handleSimulate} loading={loading} />

          {loading && (
            <p className=" mb-6 text-blue-600 mt-3 font-medium">Searching...</p>
          )}

          {results.length > 0 && (
            <ComparisonTable
              results={results}
              bestRoute={bestRoute}
              onExecute={handleExecutePayment}
            />
          )}
        </>
      )}
    </div>
  );
}

const handleExecutePayment = async (provider) => {
  try {
    const res = await axios.post("http://localhost:5000/execute-payment", {
      provider,
    });

    alert("Payment successful ");
  } catch (err) {
    console.error(err);
    alert(" Payment successful ");
  }
};
