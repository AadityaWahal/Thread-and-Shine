import React, { useState } from "react";
import { User } from "../types";
import { LogIn, UserPlus, Mail, Lock, ShieldAlert, AlertCircle, Eye, EyeOff, Key } from "lucide-react";
import { motion } from "motion/react";
import EnlightLogo from "./EnlightLogo";

interface AuthFormProps {
  onAuthSuccess: (user: User) => void;
  onNavigate: (path: string) => void;
}

export default function AuthForm({ onAuthSuccess, onNavigate }: AuthFormProps) {
  const [authMode, setAuthMode] = useState<"login" | "register" | "admin">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (authMode === "admin") {
      if (!password) {
        setErrorMsg("Please enter the Admin access passphrase.");
        return;
      }
    } else {
      if (!email || !password) {
        setErrorMsg("Please fill in all requested login fields.");
        return;
      }
    }

    setLoading(true);
    const endpoint = authMode === "admin" 
      ? "/api/auth/admin-login" 
      : authMode === "login" 
      ? "/api/auth/login" 
      : "/api/auth/register";

    const bodyArgs = authMode === "admin"
      ? { password }
      : authMode === "login"
      ? { email, password }
      : { email, password, role: "customer" };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyArgs)
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "An authentication error occurred.");
      }

      if (data.success && data.user) {
        if (data.token) {
          localStorage.setItem("aura_jwt_token", data.token);
        }
        setSuccessMsg(
          authMode === "admin"
            ? "Admin Portal Access Unlocked!"
            : authMode === "login"
            ? "Enlight Candles access authorized!"
            : "Account created successfully!"
        );
        setTimeout(() => {
          onAuthSuccess(data.user);
          onNavigate(data.user.role === "admin" ? "/admin/dashboard" : "/");
        }, 1000);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Unable to contact server credentials API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-md mx-auto" id="auth-form-container">
      <motion.div 
        className="glass-panel-heavy shadow-2xl rounded-3xl overflow-hidden p-8 space-y-6"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        id="auth-box-card"
      >
        {/* Toggle selectors tab */}
        <div className="flex border-b border-stone-200/40 text-stone-500 text-xs font-serif" id="auth-tabs-toggle">
          <button
            type="button"
            onClick={() => {
              setAuthMode("login");
              setErrorMsg(null);
            }}
            className={`w-1/3 py-3 text-center font-semibold transition-all select-none border-b-2 ${
              authMode === "login"
                ? "text-stone-900 border-amber-800 font-bold" 
                : "border-transparent text-stone-400 hover:text-stone-750"
            }`}
            id="tab-login-select"
          >
            Client Login
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode("register");
              setErrorMsg(null);
            }}
            className={`w-1/3 py-3 text-center font-semibold transition-all select-none border-b-2 ${
              authMode === "register"
                ? "text-stone-900 border-amber-800 font-bold" 
                : "border-transparent text-stone-400 hover:text-stone-750"
            }`}
            id="tab-register-select"
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode("admin");
              setErrorMsg(null);
            }}
            className={`w-1/3 py-3 text-center font-semibold transition-all select-none border-b-2 flex items-center justify-center space-x-1 ${
              authMode === "admin"
                ? "text-amber-800 border-amber-800 font-bold bg-amber-50/50" 
                : "border-transparent text-stone-400 hover:text-amber-700"
            }`}
            id="tab-admin-select"
          >
            <Key className="w-3 h-3 text-amber-700" />
            <span>Admin Portal</span>
          </button>
        </div>

        {/* Brand visual header */}
        <div className="flex flex-col items-center justify-center space-y-3 pt-1">
          <EnlightLogo size="md" showText={false} className="animate-pulse" />
          <div className="text-center space-y-1">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
              {authMode === "admin"
                ? "Admin Portal Key Access"
                : authMode === "login"
                ? "Enter Enlight Candles"
                : "Join the Candle Craft"}
            </h2>
            <p className="text-xs text-stone-500 font-sans tracking-wide">
              {authMode === "admin"
                ? "Direct database-independent access for store administration."
                : authMode === "login"
                ? "Welcome back to candlelit comfort & luxury."
                : "Instantiate client credentials to save your cart & purchases."}
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-3.5 rounded text-xs flex items-start" id="auth-error-alert">
            <AlertCircle className="w-4 h-4 shrink-0 mr-2 text-red-600 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded text-xs" id="auth-success-alert">
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" id="auth-form-body">
          {/* Email input field (Only for Client login / Register) */}
          {authMode !== "admin" && (
            <div>
              <label className="block text-xs font-mono uppercase text-stone-500 tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required={authMode !== "admin"}
                  className="w-full bg-white/50 backdrop-blur-sm border border-stone-300/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-700 py-2.5 pl-10 pr-4 text-xs text-stone-900 rounded-xl placeholder:text-stone-400 transition-all"
                  id="auth-input-email"
                />
              </div>
            </div>
          )}

          {/* Password field */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-mono uppercase text-stone-500 tracking-wider">
                {authMode === "admin" ? "Admin Access Passphrase" : "Passphrase"}
              </label>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
                {authMode === "admin" ? <Key className="w-4 h-4 text-amber-700" /> : <Lock className="w-4 h-4" />}
              </span>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={authMode === "admin" ? "Enter Admin Key (e.g. admin123)" : "••••••••"}
                required
                className="w-full bg-white/50 backdrop-blur-sm border border-stone-300/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-700 py-2.5 pl-10 pr-10 text-xs text-stone-900 rounded-xl placeholder:text-stone-400 transition-all"
                id="auth-input-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-stone-400 hover:text-stone-700"
                id="auth-toggle-password-visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Form Action submit CTA */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-stone-900 hover:bg-stone-800 text-stone-100 font-serif font-bold text-xs uppercase tracking-wider py-3 rounded shadow hover:shadow-md transition-all flex items-center justify-center space-x-1.5 disabled:opacity-50 cursor-pointer"
            id="auth-submit-btn"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-stone-600 border-t-white rounded-full animate-spin"></div>
            ) : authMode === "admin" ? (
              <>
                <Key className="w-3.5 h-3.5 text-amber-400" />
                <span>Unlock Admin Portal</span>
              </>
            ) : authMode === "login" ? (
              <>
                <LogIn className="w-3.5 h-3.5" />
                <span>Enter Atelier</span>
              </>
            ) : (
              <>
                <UserPlus className="w-3.5 h-3.5" />
                <span>Instantiate Profile</span>
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-stone-200/50" id="auth-demo-tip-footer">
          <p className="text-[11px] text-stone-400 font-sans">
            {authMode === "admin"
              ? "🔑 Admin Access is verified via the Admin Passphrase Key. No database user lookup or Gmail verification required."
              : "🔒 Administrative functions are secured via the Admin Passphrase Key tab above."}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
