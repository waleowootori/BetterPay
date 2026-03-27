import paystackLogo from "../assets/paystack.png";
import flutterwaveLogo from "../assets/flutterwave.png";
import wiseLogo from "../assets/wise.png";
import stripeLogo from "../assets/stripe.png";
import greyLogo from "../assets/grey.png";
import chipperLogo from "../assets/chipper.png";
import interswitchLogo from "../assets/interswitch.png";

const logos = {
  Paystack: paystackLogo,
  Flutterwave: flutterwaveLogo,
  Wise: wiseLogo,
  Stripe: stripeLogo,
  Grey: greyLogo,
  Chipper: chipperLogo,
  Interswitch: interswitchLogo,
};

export default function ComparisonTable({ results, bestRoute, onExecute }) {
  if (!results || results.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-6">
        Enter an amount and click Optimize 🚀
      </p>
    );
  }

  return (
    <div>
      <div className="grid md:grid-cols-2 gap-4">
        {results.map((item) => (
          <div
            key={item.name}
            className={`p-4 rounded-xl shadow-md bg-white border ${
              item.name === bestRoute ? "border-green-500 bg-green-50" : ""
            }`}>
            <div className="flex items-center gap-3 mb-3">
              <img
                src={logos[item.name]}
                alt={item.name}
                className="w-10 h-10"
              />
              <h2 className="text-lg font-semibold">{item.name}</h2>
            </div>

            <div className="text-sm text-gray-600 space-y-1">
              <p>💰 Fee: ₦{item.fee?.toFixed(2)}</p>
              <p>💱 FX Rate: {item.fx}</p>
              <p>⏱ Settlement: {item.settlement}</p>
            </div>

            {item.name === bestRoute && (
              <p className="text-green-600 font-bold mt-3">✅ Best Option</p>
            )}
          </div>
        ))}
      </div>
      {/* <p className="text-green-600 font-semibold mb-4">
        You save ₦{Math.round(worstFee - bestFee)} using {bestRoute}
      </p> */}

      <button
        onClick={() => onExecute(bestRoute)}
        className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition">
        Proceed with Best Option
      </button>
    </div>
  );
}
