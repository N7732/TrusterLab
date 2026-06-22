import React from "react";
import { Printer, LogOut, History } from "lucide-react";
const Header = ({
  currentScreen,
  onNavigate,
  currentUser,
  onLogout
}) => {
  return (
    /* @__PURE__ */ <header
      className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-white/30 shadow-sm transition-all duration-300">
      {/* @__PURE__ */ <div
        className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center py-4">
        {/* @__PURE__ */ <div
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 cursor-pointer group"
          id="header-logo-container">
          {/* @__PURE__ */ <div
            className="w-9 h-9 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary transition-transform duration-300 group-hover:rotate-12">
            {/* @__PURE__ */ <Printer size={20} strokeWidth={2.5} />}
          </div>}
          {/* @__PURE__ */ <span
            className="font-headline-md text-xl md:text-2xl font-bold tracking-tight text-secondary">
            RICHTECH
          </span>}
        </div>}
        {/* @__PURE__ */ <nav
          className="hidden md:flex items-center gap-8 font-label-md text-sm tracking-wide">
          {/* @__PURE__ */ <button
            onClick={() => onNavigate("home")}
            className={`py-1 text-on-surface-variant hover:text-secondary transition-colors relative font-medium ${currentScreen === "home" || currentScreen === "welcome" ? "text-secondary font-bold" : ""}`}
            id="nav-btn-home">
            Home
            {(currentScreen === "home" || currentScreen === "welcome") && /* @__PURE__ */ <span className="absolute bottom-0 left-0 w-full h-[2px] bg-secondary" />}
          </button>}
          {/* @__PURE__ */ <button
            onClick={() => onNavigate("story")}
            className={`py-1 text-on-surface-variant hover:text-secondary transition-colors relative font-medium ${currentScreen === "story" ? "text-secondary font-bold" : ""}`}
            id="nav-btn-story">
            Our Story
            {currentScreen === "story" && /* @__PURE__ */ <span className="absolute bottom-0 left-0 w-full h-[2px] bg-secondary" />}
          </button>}
          {/* @__PURE__ */ <button
            onClick={() => onNavigate("contact")}
            className={`py-1 text-on-surface-variant hover:text-secondary transition-colors relative font-medium ${currentScreen === "contact" ? "text-secondary font-bold" : ""}`}
            id="nav-btn-contact">
            Contact Us
            {currentScreen === "contact" && /* @__PURE__ */ <span className="absolute bottom-0 left-0 w-full h-[2px] bg-secondary" />}
          </button>}
          {currentUser && /* @__PURE__ */ <button
            onClick={() => onNavigate("history")}
            className={`py-1 text-on-surface-variant hover:text-secondary transition-colors relative font-medium flex items-center gap-1.5 ${currentScreen === "history" ? "text-secondary font-bold" : ""}`}
            id="nav-btn-history">
            {/* @__PURE__ */ <History size={15} />}
            My Bookings
            {currentScreen === "history" && /* @__PURE__ */ <span className="absolute bottom-0 left-0 w-full h-[2px] bg-secondary" />}
          </button>}
          {/* @__PURE__ */ <button
            onClick={() => onNavigate("booking")}
            className={`py-1 text-on-surface-variant hover:text-secondary transition-colors relative font-medium ${currentScreen === "booking" ? "text-secondary font-bold" : ""}`}
            id="nav-btn-booking">
            Book Session
            {currentScreen === "booking" && /* @__PURE__ */ <span className="absolute bottom-0 left-0 w-full h-[2px] bg-secondary" />}
          </button>}
        </nav>}
        {/* @__PURE__ */ <div className="flex items-center gap-3">
          {currentUser ? /* @__PURE__ */ <div className="flex items-center gap-3" id="user-controls">
            {/* @__PURE__ */ <span
              className="hidden sm:inline text-xs font-medium font-body-md text-on-surface-variant">
              {"Hi, "}
              {/* @__PURE__ */ <strong className="text-on-surface">
                {currentUser.name}
              </strong>}
            </span>}
            {/* @__PURE__ */ <div
              onClick={() => onNavigate("history")}
              className="w-8 h-8 rounded-full bg-secondary/15 text-secondary flex items-center justify-center font-bold text-xs uppercase cursor-pointer hover:bg-secondary hover:text-white transition-all duration-300"
              title="View Bookings"
              id="user-avatar-initial">
              {currentUser.name.charAt(0)}
            </div>}
            {/* @__PURE__ */ <button
              onClick={onLogout}
              className="text-on-surface-variant hover:text-secondary hover:scale-105 transition-all p-1.5 rounded-full hover:bg-secondary/10"
              title="Log Out"
              id="btn-logout-header">
              {/* @__PURE__ */ <LogOut size={18} />}
            </button>}
          </div> : /* @__PURE__ */ <button
            onClick={() => onNavigate("auth")}
            className="bg-secondary text-on-secondary px-5 py-2 rounded-full font-label-md text-xs tracking-wide hover:scale-105 active:scale-95 transition-all duration-200 shadow-md shadow-secondary/10 hover:shadow-secondary/20 font-bold"
            id="btn-login-header">
            Sign In
          </button>}
        </div>}
      </div>}
    </header>
  );
};
export {
  Header
};
