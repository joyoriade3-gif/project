import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { users } from "../users";
import {
  Bookmark,
  Heart,
  Instagram,
  Twitter,
  Linkedin,
  Facebook,
} from "lucide-react";

const StudentProfile = () => {
  const { id } = useParams();
  const user = users.find((u) => u.id === id);

  const [liked, setLiked] = useState(false);
  const [showModal, setShowModal] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0e1117] flex items-center justify-center p-6">
        <h1 className="text-white text-2xl">User Not Found</h1>
      </div>
    );
  }

  // CV Content
  const cvContent = `
  ${user.name}
  ${user.role}
  Location: ${user.location || "Unknown"}
  Email: ${user.bio.find(b => b.label === "Gmail")?.value || "Unknown"}

  Skills:
  ${user.bio.find(b => b.label === "Skills")?.value || "- N/A"}

  Experience:
  ${user.experience?.map(exp => "- " + exp).join("\n") || "- N/A"}
  `;

  const downloadCV = () => {
    const blob = new Blob([cvContent], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${user.name}_CV.txt`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#0e1117] p-6">
      <div className="w-full max-w-6xl bg-[#141922] rounded-2xl border border-[#1f2633] shadow-2xl mx-auto flex flex-col md:flex-row">
        {/* LEFT SIDE */}
        <div className="w-full md:w-1/3 p-8 border-b md:border-b-0 md:border-r border-[#1f2633] flex flex-col items-center">
          <div className="w-44 h-44 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 p-1 border border-[#2a3242] overflow-hidden">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <h3 className="text-white mt-6 text-lg">{user.name}</h3>
          <p className="text-gray-400 text-sm mt-1">{user.role}</p>

          {/* Social Media Icons */}
          <div className="flex gap-4 mt-6">
            {user.social?.instagram && (
              <a href={user.social.instagram} target="_blank" rel="noreferrer">
                <Instagram className="text-gray-400 hover:text-pink-500 cursor-pointer transition" />
              </a>
            )}
            {user.social?.twitter && (
              <a href={user.social.twitter} target="_blank" rel="noreferrer">
                <Twitter className="text-gray-400 hover:text-blue-400 cursor-pointer transition" />
              </a>
            )}
            {user.social?.linkedin && (
              <a href={user.social.linkedin} target="_blank" rel="noreferrer">
                <Linkedin className="text-gray-400 hover:text-blue-600 cursor-pointer transition" />
              </a>
            )}
            {user.social?.facebook && (
              <a href={user.social.facebook} target="_blank" rel="noreferrer">
                <Facebook className="text-gray-400 hover:text-blue-500 cursor-pointer transition" />
              </a>
            )}
          </div>

          {/* Location & Email */}
          <div className="w-full border-t border-[#1f2633] mt-6 pt-6 text-sm text-gray-400 space-y-2 text-center">
            <p>Location: {user.location || "California"}</p>
            <p>Email: {user.email || user.bio.find(b => b.label==="Gmail")?.value}</p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 p-8">
          <h2 className="text-white text-lg mb-6 border-b border-[#1f2633] pb-4">
            Bio & Other Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* LEFT COLUMN */}
            <div className="space-y-6 text-sm">
              {user.bio.map((item, idx) => (
                <div key={idx} className="border-b border-[#1f2633] pb-4">
                  <p className="text-gray-500">{item.label}</p>
                  <p className="text-white mt-1">{item.value}</p>
                </div>
              ))}
              <button
                onClick={() => setShowModal(true)}
                className="mt-4 px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                Check CV
              </button>

              {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
                  <div className="bg-[#141922] p-6 rounded-xl w-96 max-h-[80vh] overflow-y-auto relative">
                    <h2 className="text-white text-lg mb-4">{user.name} - CV Preview</h2>
                    <pre className="text-gray-300 whitespace-pre-wrap">{cvContent}</pre>

                    <button
                      onClick={downloadCV}
                      className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    >
                      Download CV
                    </button>

                    <button
                      onClick={() => setShowModal(false)}
                      className="absolute top-3 right-3 text-gray-400 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN (dummy stats as before) */}
            <div className="space-y-6 text-sm">
              <div className="border-b border-[#1f2633] pb-4">
                <p className="text-gray-500">Projects Completed</p>
                <div className="mt-2 h-2 bg-[#1c2230] rounded-full overflow-hidden">
                  <div className="w-4/5 h-full bg-green-500"></div>
                </div>
              </div>
              <div className="border-b border-[#1f2633] pb-4">
                <p className="text-gray-500">Experience Level</p>
                <div className="mt-2 h-2 bg-[#1c2230] rounded-full overflow-hidden">
                  <div className="w-3/5 h-full bg-green-500"></div>
                </div>
              </div>
              <div className="border-b border-[#1f2633] pb-4">
                <p className="text-gray-500">Performance Rating</p>
                <div className="mt-2 h-2 bg-[#1c2230] rounded-full overflow-hidden">
                  <div className="w-2/3 h-full bg-green-500"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 flex gap-4">
        <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition">
          <Bookmark size={20} className="text-black" />
        </button>
        <button
          onClick={() => setLiked(!liked)}
          className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition"
        >
          <Heart
            size={20}
            className={`transition ${liked ? "text-red-500 fill-red-500" : "text-black"}`}
          />
        </button>
      </div>
    </div>
  );
};

export default StudentProfile;