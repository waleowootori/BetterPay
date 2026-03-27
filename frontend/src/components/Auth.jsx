import { useState } from "react";

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    //  SAFE MOCK LOGIN (no backend dependency yet)
    if (email && password) {
      onLogin(email);
    }
  };

  return (
    <div className="text-center mt-17 mb-12">
      <h1 className="text-5xl font-extrabold text-amber-600 mb-4">BetterPay</h1>
      <p className="text-gray-800 max-w-2xl mx-auto text-md leading-relaxed">
        Find the fastest and most cost-effective way to send money globally.
        Compare fees, FX rates, and settlement times instantly.
      </p>
      <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow mt-10">
        <h2 className="text-xl font-bold mb-4 text-center">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            className="w-full mb-3 p-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full mb-3 p-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full bg-blue-600 text-white py-2 rounded">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p
          className="text-center mt-4 text-blue-500 cursor-pointer"
          onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Create account" : "Already have an account?"}
        </p>
      </div>
    </div>
  );
}
