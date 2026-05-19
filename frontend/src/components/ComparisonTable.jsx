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

export default function ComparisonTable({
  results,
  bestRoute,
  selectedRoute,
  onSelectRoute,
  onExecute,
}) {
  if (!results || results.length === 0) {
    return (
      <section className="rounded-[1.75rem] border border-dashed border-slate-300 bg-white/70 p-8 text-center">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-slate-400">
          No simulation yet
        </p>
        <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-950">
          Enter an amount to compare providers.
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">
          BetterPay will rank each route by fees, FX rate, and settlement time
          so you can choose with confidence.
        </p>
      </section>
    );
  }

  const best = results.find((item) => item.name === bestRoute) || results[0];
  const selected =
    results.find((item) => item.name === selectedRoute) || best || results[0];
  const highestFee = Math.max(...results.map((item) => Number(item.fee) || 0));
  const savings = Math.max(0, highestFee - (Number(best.fee) || 0));

  return (
    <section className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[1.75rem] border border-emerald-200 bg-emerald-950 p-6 text-white shadow-xl shadow-emerald-950/10">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-200">
            Selected route
          </p>
          <div className="mt-5 flex items-center gap-4">
            <ProviderLogo item={selected} isHighlighted />
            <div>
              <h2 className="text-3xl font-black tracking-tight">
                {selected.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-emerald-100">
                {selected.name === bestRoute
                  ? "Recommended as the best value route"
                  : "Manually selected from available routes"}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <MetricCard
              label="Fee"
              value={`NGN ${formatMoney(selected.fee)}`}
              dark
            />
            <MetricCard label="FX rate" value={selected.fx} dark />
            <MetricCard label="Settlement" value={selected.settlement} dark />
          </div>

          <button
            type="button"
            onClick={() => onExecute(selected.name)}
            className="mt-6 w-full rounded-2xl bg-white px-5 py-4 text-sm font-black text-emerald-950 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-emerald-50 focus:outline-none focus:ring-4 focus:ring-white/30"
          >
            Proceed with {selected.name}
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <MetricCard label="Compared" value={`${results.length} providers`} />
          <MetricCard label="Potential saving" value={`NGN ${formatMoney(savings)}`} />
          <MetricCard label="Best settlement" value={best.settlement} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {results.map((item) => {
          const isBest = item.name === bestRoute;
          const isSelected = item.name === selected.name;

          return (
            <article
              key={item.name}
              className={`rounded-[1.5rem] border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10 ${
                isSelected
                  ? "border-slate-950 ring-4 ring-slate-200"
                  : isBest
                    ? "border-emerald-300 ring-4 ring-emerald-100"
                    : "border-slate-200"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <ProviderLogo item={item} isHighlighted={isBest || isSelected} />
                  <div>
                    <h3 className="text-lg font-black text-slate-950">
                      {item.name}
                    </h3>
                    <p className="text-xs font-bold text-slate-400">
                      Payment provider
                    </p>
                  </div>
                </div>
                {(isSelected || isBest) && (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-black ${
                      isSelected
                        ? "bg-slate-950 text-white"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {isSelected ? "Selected" : "Best"}
                  </span>
                )}
              </div>

              <div className="mt-5 space-y-3">
                <DataRow label="Fee" value={`NGN ${formatMoney(item.fee)}`} />
                <DataRow label="FX rate" value={item.fx} />
                <DataRow label="Settlement" value={item.settlement} />
              </div>

              <button
                type="button"
                onClick={() => onSelectRoute(item.name)}
                className={`mt-5 w-full rounded-2xl px-4 py-3 text-sm font-black transition focus:outline-none focus:ring-4 ${
                  isSelected
                    ? "bg-slate-950 text-white focus:ring-slate-200"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700 focus:ring-emerald-100"
                }`}
              >
                {isSelected ? "Selected route" : `Choose ${item.name}`}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ProviderLogo({ item, isHighlighted }) {
  return (
    <div
      className={`grid size-12 shrink-0 place-items-center rounded-2xl border ${
        isHighlighted ? "border-emerald-200 bg-white" : "border-slate-200 bg-slate-50"
      }`}
    >
      <img
        src={logos[item.name]}
        alt={`${item.name} logo`}
        className="max-h-8 max-w-8 object-contain"
      />
    </div>
  );
}

function MetricCard({ label, value, dark = false }) {
  return (
    <div
      className={`rounded-[1.25rem] border p-4 ${
        dark
          ? "border-white/10 bg-white/10"
          : "border-slate-200 bg-white shadow-sm"
      }`}
    >
      <p
        className={`text-xs font-black uppercase tracking-[0.16em] ${
          dark ? "text-emerald-100" : "text-slate-400"
        }`}
      >
        {label}
      </p>
      <p
        className={`mt-2 text-lg font-black leading-tight ${
          dark ? "text-white" : "text-slate-950"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function DataRow({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
      <span className="text-sm font-bold text-slate-500">{label}</span>
      <span className="text-sm font-black text-slate-950">{value}</span>
    </div>
  );
}

function formatMoney(value) {
  return Number(value || 0).toLocaleString("en-NG", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
}
