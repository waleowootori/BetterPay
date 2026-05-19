import { useState } from "react";
import fintechBg from "../assets/fintech-bg.jpg";
import Logo from "./Logo";

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      onLogin(email);
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <section className="relative isolate min-h-screen px-5 py-5 sm:px-8 lg:px-10">
        <img
          src={fintechBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,6,23,0.94)_0%,rgba(2,6,23,0.78)_43%,rgba(2,6,23,0.42)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_16%_18%,rgba(52,211,153,0.22),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(96,165,250,0.18),transparent_24%)]" />

        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-[1.5rem] border border-white/80 bg-white/75 px-4 py-3 shadow-sm backdrop-blur sm:rounded-full">
          <Logo />
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-emerald-300 hover:text-emerald-700"
          >
            {isLogin ? "Create account" : "Sign in"}
          </button>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-8 py-10 sm:gap-10 sm:py-12 lg:min-h-[calc(100vh-96px)] lg:grid-cols-[1.08fr_0.92fr] lg:py-10">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-2 text-sm font-bold text-emerald-100 shadow-sm backdrop-blur">
              <span className="size-2 rounded-full bg-emerald-500" />
              Built for freelancers, teams, and digital agencies
            </div>

            <h1 className="max-w-4xl text-4xl font-black leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Route global payments with boardroom clarity.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
              Compare fees, FX rates, and settlement speed across top providers
              before you move money. BetterPay turns payment choice into a clean,
              defensible decision.
            </p>

            <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
              {[
                ["Route", "comparison"],
                ["FX", "visibility"],
                ["Fee", "estimates"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-[1.25rem] border border-white/15 bg-white/10 p-4 shadow-sm backdrop-blur"
                >
                  <p className="text-2xl font-black text-white">{value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white bg-white/85 p-5 shadow-2xl shadow-slate-900/10 backdrop-blur sm:p-7">
            <div className="mb-6">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
                Workspace access
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">
                {isLogin ? "Welcome back" : "Create your BetterPay account"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Use any email and password to enter the demo workspace.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block">
                <span className="text-sm font-bold text-slate-700">Email</span>
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              <label className="block">
                <span className="text-sm font-bold text-slate-700">
                  Password
                </span>
                <input
                  type="password"
                  placeholder="Enter password"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-2xl bg-slate-950 px-5 py-4 text-sm font-black text-white shadow-lg shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
              >
                {isLogin ? "Enter dashboard" : "Start optimizing"}
              </button>
            </form>

            <button
              type="button"
              className="mt-5 w-full text-center text-sm font-bold text-slate-500 transition hover:text-emerald-700"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin
                ? "New to BetterPay? Create an account"
                : "Already have an account? Sign in"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
