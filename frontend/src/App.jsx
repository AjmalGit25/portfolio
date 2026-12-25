import { useState, useEffect } from "react";
import { Outlet, useLocation, useSearchParams } from "react-router-dom";
import Sidebar from "../src/components/Sidebar.jsx";
import { RiMenuUnfoldLine, RiMenuFoldLine, RiCloseLargeFill } from "react-icons/ri";
import axios from "axios";
import BACKEND_URL from "../config/api.js";
import AIChatbot from "./components/AIChatbot/AIChatbot.jsx";
import Intro from "./components/Intro/Intro.jsx";
import AchievementModal from "./components/AchievementModal/AchievementModal.jsx";

const pageNames = {
  "/": "Home",
  "/about": "About",
  "/skills": "Skills",
  "/experience": "Experience",
  "/education": "Education",
  "/projects": "Projects",
  "/github": "Github",
  "/achievements": "Achievements",
  "/contact": "Contact",
};

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const [showIntro, setShowIntro] = useState(false);
  const [introExit, setIntroExit] = useState(false);
  const normalizedPath = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const pageName = pageNames[normalizedPath] || "Not Found";


  // =====================================
  // Intro Page Showing mechanism
  // =====================================

  // Set Session Storage to show the intro page only once per session
  useEffect(() => {
    const hasVisited = sessionStorage.getItem("hasVisited");

    if (!hasVisited) {
      setShowIntro(true);
      sessionStorage.setItem("hasVisited", "true");
    }
  }, []);

  // Handle Intro Exit Animation
  useEffect(() => {
    if (!showIntro) return;

    const timer = setTimeout(() => {
      setIntroExit(true);

      setTimeout(() => {
        setShowIntro(false);
      }, 1000); // same as duration-1000
    }, 3000);

    return () => clearTimeout(timer);
  }, [showIntro]);


  // ===================================
  // Count Unique Visitors mechanism
  // ===================================

  // Check for referral or UTM source in the URL
  const source = searchParams.get("ref") || searchParams.get("utm_source");

  // Generate Unique Visitor Id
  const generateVisitorId = () => {
    if (crypto.randomUUID) {
      return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(36).substring(2)}-${Math.random().toString(36).substring(2)}`;
  };

  // Set Visitor Id & Make the API call to Express Backend
  useEffect(() => {
    let visitorId = localStorage.getItem("visitorId");

    if (!visitorId) {
      visitorId = generateVisitorId();
      localStorage.setItem("visitorId", visitorId);
    }
    console.log("Backend url: ", BACKEND_URL);
    axios.post(`${BACKEND_URL}/api/v1/visitors`, { visitorId, source });
  }, []);



  // ===================================
  // Achievement Modal mechanism 
  // ===================================
  const [showModal, setShowModal] = useState(false);

  // Show the Achievement Modal after 5 seconds
  useEffect(() => {
    // Check if modal has already appeared in this session
    const hasSeenModal = sessionStorage.getItem("achievementModalShown");

    if (hasSeenModal) return;

    const timer = setTimeout(() => {
      setShowModal(true);
      sessionStorage.setItem("achievementModalShown", "true");
    }, 20000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* ============ Intro Page ============ */}
      {showIntro && (
        <Intro exit={introExit} pageName={pageName} />
      )}

      {/* ============ Achievement Modal ============ */}
      {showModal && <AchievementModal />}

      {/* ============ Portfolio ============ */}
      <div className="min-h-screen bg-linear-to-l from-blue-800 to-blue-950 relative">
        <div className="flex">


          {/* Menu Toggle Button for Mobile devices: Fixed @ Top-Left corner */}
          <button
            onClick={() => setMobileOpen(prev => !prev)}
            className="sm:hidden fixed -left-2 top-3 z-50 bg-blue-500 text-white border border-blue-300 py-2 px-2 pl-4 rounded-md inline-flex items-center gap-2">
            {mobileOpen ? <RiMenuFoldLine /> : <RiMenuUnfoldLine />}
            <span className="h-3 w-3 bg-blue-300 rounded-full animate-ping"></span>
            <span className="h-2 w-2 bg-blue-700 -ml-4.5 rounded-full"></span>
            <span className="h-px w-5 bg-blue-700 -ml-2"></span>
            <span className="text-sm">menu</span>
          </button>


          {/* Sidebar for Desktop: Left side of every Page */}
          <Sidebar
            isMobileOpen={mobileOpen}
            onClose={() => setMobileOpen(false)}
          />

          {/* Render child pages */}
          <div className="flex-1">
            <Outlet />
          </div>
        </div>

        {/* AIChatbot in Every page */}
        <AIChatbot />
      </div>
    </>
  )
}

export default App;
