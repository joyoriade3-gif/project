import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const StudentHireLogin = () => {
  const [activeTab, setActiveTab] = useState("student");
  const navigate = useNavigate();

  const handleGoogleLogin = () => {
    console.log(`Login with Google as ${activeTab}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // If HTML validation passes, navigate
    if (activeTab === "student") {
      navigate("/StudentProfile");
    } else {
      navigate("/PublicDashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-200 p-6">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg border border-slate-100 overflow-hidden">
        
        {/* Header Toggle */}
        <div className="flex p-2 bg-slate-100/50 m-6 rounded-2xl relative">
          <div
            className={`absolute top-2 bottom-2 w-[calc(50%-8px)] bg-[#1f2b6c] rounded-xl transition-all duration-300 ease-in-out shadow-lg ${
              activeTab === "student" ? "left-2" : "left-[50%]"
            }`}
          />

          <button
            type="button"
            onClick={() => setActiveTab("student")}
            className={`relative z-10 w-1/2 py-3 text-sm font-bold transition-colors duration-300 ${
              activeTab === "student" ? "text-white" : "text-slate-500"
            }`}
          >
            Student Login
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("recruiter")}
            className={`relative z-10 w-1/2 py-3 text-sm font-bold transition-colors duration-300 ${
              activeTab === "recruiter" ? "text-white" : "text-slate-500"
            }`}
          >
            Recruiter Login
          </button>
        </div>

        {/* Content */}
        <div className="px-10 pb-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold text-slate-800">
              {activeTab === "student"
                ? "Welcome back, Scholar!"
                : "Find Your Next Talent"}
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              {activeTab === "student"
                ? "Access your dashboard and courses."
                : "Login to browse and hire our top students."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1 ml-1">
                {activeTab === "student" ? "Student Email" : "Work Email"}
              </label>
              <input
                type="email"
                placeholder={
                  activeTab === "student"
                    ? "student@uni.com"
                    : "hiring@company.com"
                }
                pattern="^[^\s@]+@[^\s@]+\.[a-zA-Z]{3,}$"
                title="Email must have at least 3 letters after the dot (e.g., example.com)"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none transition-all focus:border-[#1f2b6c] focus:ring-4 focus:ring-[#1f2b6c]/10"
                required
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between mb-1 ml-1">
                <label className="block text-sm font-semibold text-slate-700">
                  Password
                </label>
                <a
                  href="#"
                  className="text-xs font-medium text-[#1f2b6c] hover:underline"
                >
                  Forgot?
                </a>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$"
                title="Password must be at least 8 characters and include uppercase, lowercase, and a number"
                minLength={8}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none transition-all focus:border-[#1f2b6c] focus:ring-4 focus:ring-[#1f2b6c]/10"
                required
              />
            </div>

            {/* Recruiter Extra Field */}
            {activeTab === "recruiter" && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <label className="block text-sm font-semibold text-slate-700 mb-1 ml-1">
                  Company ID (Optional)
                </label>
                <input
                  type="text"
                  placeholder="ORG-12345"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none transition-all focus:border-[#1f2b6c] focus:ring-4 focus:ring-[#1f2b6c]/10"
                />
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#1f2b6c] hover:bg-[#162052] text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-[0.98]"
            >
              {activeTab === "student"
                ? "Sign In as Student"
                : "Sign In as Recruiter"}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-200"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-slate-400">
                Social Login
              </span>
            </div>
          </div>

          {/* Google Login */}
          <button
            onClick={handleGoogleLogin}
            type="button"
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 py-3 rounded-xl hover:bg-slate-50 transition-all font-semibold text-slate-700"
          >
            <img
              src="https://www.svgrepo.com/show/355037/google.svg"
              className="w-5 h-5"
              alt="Google"
            />
            Continue with Google
          </button>

          <p className="text-center text-sm text-slate-600 mt-8">
            New here?{" "}
            <Link
              to="/register"
              className="font-bold text-[#1f2b6c] hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentHireLogin;