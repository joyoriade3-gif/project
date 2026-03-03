import { Link } from "react-router-dom";
import React, { useState } from "react";
import { LayoutDashboard, Users, Globe, Settings } from "lucide-react";
import Sidebar from "../components/Sidebar";

const videos = ["/first.mp4", "/second.mp4"];

const LandingPage = () => {
  // const navigate = useNavigate();

  const [currentVideo, setCurrentVideo] = useState(0);

  const handleVideoEnd = () => {
    setCurrentVideo((prev) => (prev + 1) % videos.length);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden flex bg-black text-white">
      {/* Background Video 1 (Switching Video) */}
      <video
        key={currentVideo}
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={videos[currentVideo]} type="video/mp4" />
      </video>

      {/* Background Video 2 (Overlay Loop Video) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40 z-10"
      >
        <source src="/video.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-20" />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Section */}
      <div className="flex-1 relative z-30">
        {/* Navbar */}
        <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-12 py-6">
          <h1 className="text-2xl font-bold tracking-wide">Appclick</h1>

          <p className="text-sm opacity-80">Company Talent Intelligence</p>
        </nav>

        {/* Center Content */}
        <div className="h-full flex items-center justify-center text-center px-6">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              AI Powered{" "}
              <span className="text-blue-500">Career Intelligence</span>
            </h2>

            <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-80">
              Evaluate, Rank and Showcase Internship Talent using GitHub
              Analytics, Smart Matching Algorithms and AI Resume Generation.
            </p>

            <div className="mt-8">
              <Link to="/student">
                <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl transition duration-300">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
