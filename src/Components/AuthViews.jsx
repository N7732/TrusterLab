import React, { useState } from "react";
import { Eye, EyeOff, Mail, Lock, User as UserIcon, Phone, CheckCircle } from "lucide-react";
const AuthView = ({
  onLoginSuccess,
  activeTab,
  setActiveTab
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPhone, setRegisterPhone] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      const loggedInUser = {
        id: Math.random().toString(36).substring(2, 9),
        name: email.split("@")[0].toUpperCase(),
        email,
        phone: "+1 (555) 432-8765"
      };
      localStorage.setItem("richtech_currentUser", JSON.stringify(loggedInUser));
      setTimeout(() => {
        onLoginSuccess(loggedInUser);
      }, 1e3);
    }, 1200);
  };
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (registerPassword !== registerConfirmPassword) {
      setErrorMsg("Passwords do not match. Please verify.");
      return;
    }
    setLoading(true);
    setErrorMsg("");
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      const registeredUser = {
        id: Math.random().toString(36).substring(2, 9),
        name: registerName,
        email: registerEmail,
        phone: registerPhone
      };
      localStorage.setItem("richtech_currentUser", JSON.stringify(registeredUser));
      setTimeout(() => {
        onLoginSuccess(registeredUser);
      }, 1e3);
    }, 1200);
  };
  const handleGoogleMockIn = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      const googleUser = {
        id: "g-" + Math.random().toString(36).substring(2, 9),
        name: "Alex Vance",
        email: "vance@executive.com",
        phone: "+1 (555) 019-2834"
      };
      localStorage.setItem("richtech_currentUser", JSON.stringify(googleUser));
      setTimeout(() => {
        onLoginSuccess(googleUser);
      }, 1e3);
    }, 1e3);
  };
  return (
    /* @__PURE__ */ <div className="animate-fade-up max-w-md mx-auto px-4 md:px-0 pt-0 pb-8 md:pb-16">
      {/* @__PURE__ */ <div className="text-center mb-8">
        {/* @__PURE__ */ <h1
          className="font-headline-xl text-3xl md:text-4xl font-extrabold text-on-surface mb-2">
          Welcome Back
        </h1>}
        {/* @__PURE__ */ <p className="font-body-md text-sm text-on-surface-variant max-w-xs mx-auto">
          Precision in every pixel, artisan craft in every print.
        </p>}
      </div>}
      {/* @__PURE__ */ <div
        className="w-full glass-panel rounded-2xl overflow-hidden ambient-shadow border border-white/50 relative">
        {/* @__PURE__ */ <div className="flex border-b border-outline-variant/30">
          {/* @__PURE__ */ <button
            onClick={() => {
              setActiveTab("login");
              setErrorMsg("");
            }}
            className={`flex-1 py-4 font-label-md text-sm font-semibold transition-all duration-300 ${activeTab === "login" ? "text-secondary border-b-2 border-secondary" : "text-on-surface-variant hover:text-secondary"}`}
            id="tab-login">
            Login
          </button>}
          {/* @__PURE__ */ <button
            onClick={() => {
              setActiveTab("register");
              setErrorMsg("");
            }}
            className={`flex-1 py-4 font-label-md text-sm font-semibold transition-all duration-300 ${activeTab === "register" ? "text-secondary border-b-2 border-secondary" : "text-on-surface-variant hover:text-secondary"}`}
            id="tab-register">
            Register
          </button>}
        </div>}
        {/* @__PURE__ */ <div className="p-6 md:p-8">
          {errorMsg && /* @__PURE__ */ <div
            className="p-3 bg-error/10 border border-error/20 text-error text-xs rounded-lg mb-4 font-body-md font-bold">
            {errorMsg}
          </div>}
          {success ? /* @__PURE__ */ <div className="py-12 text-center space-y-4 animate-fade-up">
            {/* @__PURE__ */ <span
              className="w-14 h-14 bg-tertiary/10 text-tertiary rounded-full flex items-center justify-center mx-auto mb-2">
              {/* @__PURE__ */ <CheckCircle size={32} />}
            </span>}
            {/* @__PURE__ */ <h3 className="font-headline-md text-lg font-bold text-on-surface">
              Authenticated!
            </h3>}
            {/* @__PURE__ */ <p className="font-body-md text-sm text-on-surface-variant">
              Redirecting back to your print house session...
            </p>}
          </div> : /* @__PURE__ */ <React.Fragment>
            {activeTab === "login" ? /* @__PURE__ */ <form onSubmit={handleLoginSubmit} className="space-y-6">
              {/* @__PURE__ */ <div className="space-y-2">
                {/* @__PURE__ */ <label
                  className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                  Email Address
                </label>}
                {/* @__PURE__ */ <div className="relative">
                  {/* @__PURE__ */ <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/40 border border-outline-variant/50 focus:border-secondary p-3.5 rounded-lg transition-all font-body-md pl-10"
                    placeholder="name@company.com"
                    required={true}
                    disabled={loading} />}
                  {/* @__PURE__ */ <Mail
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline-variant" />}
                </div>}
              </div>}
              {/* @__PURE__ */ <div className="space-y-2">
                {/* @__PURE__ */ <label
                  className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                  Password
                </label>}
                {/* @__PURE__ */ <div className="relative">
                  {/* @__PURE__ */ <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/40 border border-outline-variant/50 focus:border-secondary p-3.5 rounded-lg transition-all font-body-md pl-10 pr-10"
                    placeholder={"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"}
                    required={true}
                    disabled={loading} />}
                  {/* @__PURE__ */ <Lock
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline-variant" />}
                  {/* @__PURE__ */ <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-outline-variant hover:text-on-surface transition-colors"
                    title={showPassword ? "Hide password" : "Show password"}>
                    {showPassword ? /* @__PURE__ */ <EyeOff size={16} /> : /* @__PURE__ */ <Eye size={16} />}
                  </button>}
                </div>}
              </div>}
              {/* @__PURE__ */ <div className="flex items-center justify-between font-label-md text-xs">
                {/* @__PURE__ */ <label
                  className="flex items-center gap-2 cursor-pointer select-none text-on-surface-variant">
                  {/* @__PURE__ */ <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                    className="rounded border-outline-variant text-secondary focus:ring-secondary" />}
                  {/* @__PURE__ */ <span>
                    Remember Me
                  </span>}
                </label>}
                {/* @__PURE__ */ <a href="#" className="text-secondary hover:underline font-bold">
                  Forgot Password?
                </a>}
              </div>}
              {/* @__PURE__ */ <button
                type="submit"
                disabled={loading}
                className="w-full bg-secondary text-white py-3.5 rounded-lg font-label-md text-sm font-bold uppercase tracking-wider hover:scale-[1.02] active:scale-98 transition-all disabled:opacity-50">
                {loading ? "PROCESSING..." : "Sign In"}
              </button>}
              {/* @__PURE__ */ <div className="relative py-2">
                {/* @__PURE__ */ <div className="absolute inset-0 flex items-center">
                  {/* @__PURE__ */ <div className="w-full border-t border-outline-variant/30" />}
                </div>}
                {/* @__PURE__ */ <div className="relative flex justify-center">
                  {/* @__PURE__ */ <span
                    className="bg-green-600 text-white px-4 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
                    OR CONTINUE WITH
                  </span>}
                </div>}
              </div>}
              {/* @__PURE__ */ <button
                type="button"
                onClick={handleGoogleMockIn}
                disabled={loading}
                className="w-full border border-outline-variant/50 bg-white/40 py-3.5 rounded-lg font-label-md text-xs font-bold flex items-center justify-center gap-3 hover:bg-white transition-colors">
                {/* @__PURE__ */ <Mail size={16} className="text-secondary" />}
                Google Sign In
              </button>}
            </form> : /* @__PURE__ */ <form onSubmit={handleRegisterSubmit} className="space-y-6">
              {/* @__PURE__ */ <div className="space-y-2">
                {/* @__PURE__ */ <label
                  className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                  Full Name
                </label>}
                {/* @__PURE__ */ <div className="relative">
                  {/* @__PURE__ */ <input
                    type="text"
                    value={registerName}
                    onChange={(e) => setRegisterName(e.target.value)}
                    className="w-full bg-white/40 border border-outline-variant/50 focus:border-secondary p-3.5 rounded-lg transition-all font-body-md pl-10"
                    placeholder="John Doe"
                    required={true}
                    disabled={loading} />}
                  {/* @__PURE__ */ <UserIcon
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline-variant" />}
                </div>}
              </div>}
              {/* @__PURE__ */ <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* @__PURE__ */ <div className="space-y-2">
                  {/* @__PURE__ */ <label
                    className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                    Email Address
                  </label>}
                  {/* @__PURE__ */ <div className="relative">
                    {/* @__PURE__ */ <input
                      type="email"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      className="w-full bg-white/40 border border-outline-variant/50 focus:border-secondary p-3.5 rounded-lg transition-all font-body-md pl-10"
                      placeholder="john@example.com"
                      required={true}
                      disabled={loading} />}
                    {/* @__PURE__ */ <Mail
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline-variant" />}
                  </div>}
                </div>}
                {/* @__PURE__ */ <div className="space-y-2">
                  {/* @__PURE__ */ <label
                    className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                    Phone Number
                  </label>}
                  {/* @__PURE__ */ <div className="relative">
                    {/* @__PURE__ */ <input
                      type="tel"
                      value={registerPhone}
                      onChange={(e) => setRegisterPhone(e.target.value)}
                      className="w-full bg-white/40 border border-outline-variant/50 focus:border-secondary p-3.5 rounded-lg transition-all font-body-md pl-10"
                      placeholder="+1 (555) 000-0000"
                      required={true}
                      disabled={loading} />}
                    {/* @__PURE__ */ <Phone
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline-variant" />}
                  </div>}
                </div>}
              </div>}
              {/* @__PURE__ */ <div className="space-y-2">
                {/* @__PURE__ */ <label
                  className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                  Password
                </label>}
                {/* @__PURE__ */ <div className="relative">
                  {/* @__PURE__ */ <input
                    type="password"
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    className="w-full bg-white/40 border border-outline-variant/50 focus:border-secondary p-3.5 rounded-lg transition-all font-body-md pl-10"
                    placeholder="Min. 8 characters"
                    required={true}
                    disabled={loading} />}
                  {/* @__PURE__ */ <Lock
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline-variant" />}
                </div>}
              </div>}
              {/* @__PURE__ */ <div className="space-y-2">
                {/* @__PURE__ */ <label
                  className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                  Confirm Password
                </label>}
                {/* @__PURE__ */ <div className="relative">
                  {/* @__PURE__ */ <input
                    type="password"
                    value={registerConfirmPassword}
                    onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                    className="w-full bg-white/40 border border-outline-variant/50 focus:border-secondary p-3.5 rounded-lg transition-all font-body-md pl-10"
                    placeholder="Confirm your password"
                    required={true}
                    disabled={loading} />}
                  {/* @__PURE__ */ <Lock
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline-variant" />}
                </div>}
              </div>}
              {/* @__PURE__ */ <p
                className="text-[10px] font-caption text-on-surface-variant text-center opacity-85 leading-normal">
                By creating an account, you agree to our
                {" "}
                {/* @__PURE__ */ <a href="#" className="text-secondary underline font-bold">
                  Terms of Service
                </a>}
                {" "}
                and Privacy Code.
              </p>}
              {/* @__PURE__ */ <button
                type="submit"
                disabled={loading}
                className="w-full bg-secondary text-white py-3.5 rounded-lg font-label-md text-sm font-bold uppercase tracking-wider hover:scale-[1.02] active:scale-98 transition-all disabled:opacity-50">
                {loading ? "PROCESSING..." : "Create Account"}
              </button>}
              {/* @__PURE__ */ <button
                type="button"
                onClick={handleGoogleMockIn}
                disabled={loading}
                className="w-full border border-outline-variant/50 bg-white/40 py-3.5 rounded-lg font-label-md text-xs font-bold flex items-center justify-center gap-3 hover:bg-white transition-colors">
                {/* @__PURE__ */ <Mail size={16} className="text-secondary" />}
                Sign up with Google
              </button>}
            </form>}
          </React.Fragment>}
        </div>}
      </div>}
    </div>
  );
};
export {
  AuthView
};
