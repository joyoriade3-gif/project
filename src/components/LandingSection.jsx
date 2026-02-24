import React, { useState } from "react";

const videos = ["/first.mp4", "/second.mp4"];

const LandingSection = () => {
  const [currentVideo, setCurrentVideo] = useState(0);

  const handleVideoEnd = () => {
    setCurrentVideo((prev) => (prev + 1) % videos.length);
  };

  return (
    <section className="relative w-full h-full overflow-hidden">
      <video
        key={currentVideo}
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videos[currentVideo]} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Welcome to Appclick
        </h1>
        <p className="text-white text-lg md:text-2xl mb-8 max-w-2xl">
          Empowering your business with modern solutions. Join us today and grow your potential.
        </p>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default LandingSection;