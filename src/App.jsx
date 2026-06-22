import { useState, useEffect } from "react";
import { Header } from "./Components/Header";
import { Footer } from "./Components/Footer";
import { LandingView } from "./Components/LandingViews";
import { OurStoryView } from "./Components/OurStory";
import { AuthView } from "./Components/AuthViews";
import { BookingWizard } from "./Components/BookingWizard";
import { MyBookingsView } from "./Components/MyBooking";
import { ContactView } from "./Components/ContactView";
import { AnimatePresence } from "motion/react";
const MOCK_INITIAL_BOOKINGS = [
  {
    id: "RT-2026-4819",
    userEmail: "vance@executive.com",
    userName: "Alex Vance",
    userPhone: "+1 (555) 019-2834",
    visitDate: "2026-06-25",
    preferredTime: "11:00 AM - 01:00 PM",
    productType: "Packaging Mockup",
    quantity: 150,
    size: "Custom",
    colorType: "Full CMYK",
    fileName: "Vance_Luxury_Villas_Catalog.pdf",
    urgency: "Express (Next Day)",
    status: "Ready for Pickup",
    timestamp: "2026-06-22T02:00:00Z"
  },
  {
    id: "RT-2026-9281",
    userEmail: "vance@executive.com",
    userName: "Alex Vance",
    userPhone: "+1 (555) 019-2834",
    visitDate: "2026-07-02",
    preferredTime: "02:00 PM - 04:00 PM",
    productType: "Business Card",
    quantity: 1e3,
    size: "Standard",
    colorType: "Full CMYK",
    fileName: "Vance_Hot_Stamping_Cards.ai",
    urgency: "Standard (3-5 Days)",
    status: "In Production",
    timestamp: "2026-06-22T02:05:00Z"
  }
];
function App() {
  const [currentScreen, setCurrentScreen] = useState("home");
  const [currentUser, setCurrentUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [authTab, setAuthTab] = useState("login");
  useEffect(() => {
    const storedUser = localStorage.getItem("richtech_currentUser");
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed loading currentUser session", e);
      }
    }
    const storedBookings = localStorage.getItem("richtech_bookings");
    if (storedBookings) {
      try {
        setBookings(JSON.parse(storedBookings));
      } catch (e) {
        console.error("Failed loading bookings", e);
        setBookings(MOCK_INITIAL_BOOKINGS);
      }
    } else {
      setBookings(MOCK_INITIAL_BOOKINGS);
      localStorage.setItem("richtech_bookings", JSON.stringify(MOCK_INITIAL_BOOKINGS));
    }
  }, []);
  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentScreen("home");
  };
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("richtech_currentUser");
    setCurrentScreen("home");
  };
  const handleNewBooking = (newBookingData) => {
    const freshId = `RT-2026-${Math.floor(1e3 + Math.random() * 9e3)}`;
    const freshBooking = {
      ...newBookingData,
      id: freshId,
      status: "Pending",
      timestamp: (/* @__PURE__ */ (new Date())).toISOString()
    };
    const updatedBookings = [freshBooking, ...bookings];
    setBookings(updatedBookings);
    localStorage.setItem("richtech_bookings", JSON.stringify(updatedBookings));
  };
  const navigateToScreen = (screen) => {
    if (screen === "history" && !currentUser) {
      setAuthTab("login");
      setCurrentScreen("auth");
    } else {
      setCurrentScreen(screen);
    }
  };
  return (
    /* @__PURE__ */ <div
      className="min-h-screen bg-background text-on-surface font-body-md flex flex-col antialiased selection:bg-secondary/25 selection:text-secondary overscroll-none">
      {/* @__PURE__ */ <Header
        currentScreen={currentScreen}
        onNavigate={navigateToScreen}
        currentUser={currentUser}
        onLogout={handleLogout} />}
      {/* @__PURE__ */ <main className="flex-1 pt-24 pb-4">
        {/* @__PURE__ */ <AnimatePresence mode="wait">
          {currentScreen === "home" && /* @__PURE__ */ <LandingView onNavigate={navigateToScreen} />}
          {currentScreen === "story" && /* @__PURE__ */ <OurStoryView />}
          {currentScreen === "booking" && /* @__PURE__ */ <BookingWizard
            currentUser={currentUser}
            onNavigate={navigateToScreen}
            onBookingSubmit={handleNewBooking} />}
          {currentScreen === "auth" && /* @__PURE__ */ <AuthView
            onLoginSuccess={handleLogin}
            activeTab={authTab}
            setActiveTab={setAuthTab} />}
          {currentScreen === "history" && /* @__PURE__ */ <MyBookingsView
            currentUser={currentUser}
            bookings={bookings}
            onNavigate={navigateToScreen} />}
          {currentScreen === "contact" && /* @__PURE__ */ <ContactView />}
        </AnimatePresence>}
      </main>}
      {/* @__PURE__ */ <Footer onNavigate={navigateToScreen} />}
    </div>
  );
}
export {
  App as default
};
