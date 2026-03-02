import React, { useState } from "react";
import { Link, Links, useNavigate } from "react-router-dom";

const LoginPage = () => {
    
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Email must end with . + exactly 3 letters
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{3}$/;

    // Password must contain at least 1 uppercase and at least 1 other character
    const passwordRegex = /^(?=.*[A-Z])(?=.*\S).+$/;

    if (!emailRegex.test(email)) {
      setError("Email must end with a valid 3-letter domain like .com");
      return;
    }

    if (!passwordRegex.test(password)) {
      setError(
        "Password must contain at least one uppercase letter and one other character."
      );
      return;
    }

    setError("");
    navigate("/dashboard"); // change this to your next page
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 to-slate-200 p-4">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md border border-slate-100">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-800">
            Welcome Back
          </h2>
          <p className="text-slate-500 mt-2 text-sm">
            Please enter your details to sign in
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1 ml-1">
              Email Address
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-[#1f2b6c] focus:ring-4 focus:ring-[#1f2b6c]/10"
              required
            />
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between mb-1 ml-1">
              <label className="block text-sm font-semibold text-slate-700">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-xs font-medium text-[#1f2b6c] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-[#1f2b6c] focus:ring-4 focus:ring-[#1f2b6c]/10"
              required
            />
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-sm font-medium">{error}</p>
          )}

          {/* Sign In Button */}
           <button
            type="submit"
            className="w-full bg-[#1f2b6c] hover:bg-[#162052] text-white font-bold py-3.5 rounded-xl shadow-lg transition-all active:scale-[0.98]"
          >
            Sign In
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-slate-200"></span>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-slate-400">
              Or continue with
            </span>
          </div>
        </div>

        {/* Google Button */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 py-3 rounded-xl hover:bg-slate-50 transition-all font-semibold text-slate-700 active:scale-[0.98]"
        >
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            className="w-5 h-5"
            alt="Google"
          />
          Sign in with Google
        </button>

        <p className="text-center text-sm text-slate-600 mt-8">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-bold text-[#1f2b6c] hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;