import React, { useState } from "react";
import { Settings, BookOpen, Users } from "lucide-react";
import Sidebar from "../components/Sidebar";

const videos = ["/first.mp4", "/second.mp4"];

const LandingPage = () => {
  const [currentVideo, setCurrentVideo] = useState(0);

  const handleVideoEnd = () => {
    setCurrentVideo((prev) => (prev + 1) % videos.length);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden flex bg-black text-white">

      {/* Background Video 1 */}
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

      {/* Background Video 2 */}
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
      <div className="absolute inset-0 bg-black/60 z-20" />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 relative z-30">

        {/* Navbar */}
        <nav className="absolute top-0 left-0 w-full z-40 backdrop-blur-md bg-black/30 border-b border-white/10">
  <div className="flex items-center justify-between px-8 md:px-12 py-4">

    {/* Logo + Text */}
    <div className="flex items-center gap-4">
  {/* Cropped Logo */}
  <div className="h-10 md:h-12 w-10 md:w-8 overflow-hidden rounded">
    <img
      src="https://appclick.ng/portal/uploads/school_content/admin_logo/1692202493-89741823864dcf5fd4617b!appclick-academy-logo-best-tech-training-center-in-ibadan-lagos-nigeria%20(1).png"
      alt="Company Logo"
      className="h-full w-full object-cover object-left"
    />
  </div>

      {/* Company Name and Tagline */}
      <div className="flex flex-col leading-tight">
        <h1 className="text-lg md:text-xl font-semibold tracking-wide">
          AppClick ICT
        </h1>
        <p className="text-xs md:text-sm opacity-70">
          Company Talent Intelligence
        </p>
      </div>
    </div>
  </div>
</nav>
        {/* Center Content */}
        <div className="flex flex-col items-center justify-center min-h-screen px-4">

          <h1 className="text-3xl md:text-4xl font-semibold text-center">
            Welcome to AppClick ICT
          </h1>

          <p className="opacity-80 mt-2 text-center">
            Your Hub for Educational Management
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 w-full max-w-4xl">

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 flex flex-col items-center hover:bg-white/20 transition duration-300">
              <Settings size={40} className="mb-4 text-blue-400" />
              <p className="font-medium">ADMIN CONTROLS</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 flex flex-col items-center hover:bg-white/20 transition duration-300">
              <BookOpen size={40} className="mb-4 text-blue-400" />
              <p className="font-medium">STUDENT PORTAL</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 flex flex-col items-center hover:bg-white/20 transition duration-300">
              <Users size={40} className="mb-4 text-blue-400" />
              <p className="font-medium">COMMUNITY HUB</p>
            </div>

          </div>

          <button className="mt-10 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md transition">
            EXPLORE FURTHER
          </button>

        </div>
      </div>
    </div>
  );
};

export default LandingPage;