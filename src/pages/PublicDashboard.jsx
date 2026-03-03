import React from "react";
import { Hash, Youtube, Instagram } from "lucide-react";

const PublicDashboard = () => {
  // --- Single User Profile Component ---
  const UserProfileCard = ({ user }) => (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 flex flex-col space-y-6 w-full">
      {/* Profile Card */}
      <div className="flex items-start gap-4">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-blue-300 flex items-center justify-center">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-1 right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#1a1a1a]"></div>
        </div>

        <div className="flex-1">
          <h2 className="text-lg font-semibold text-white">{user.name}</h2>
          <p className="text-xs text-gray-400">{user.role}</p>
        </div>
      </div>

      {/* Bio Details */}
      <div className="bg-[#121212] p-3 rounded-lg border border-[#2a2a2a] space-y-2">
        {user.bio.map((item, idx) => (
          <div key={idx}>
            <p className="text-xs text-gray-500">{item.label}</p>
            <p className="text-sm text-white">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Social Media */}
      <div className="flex items-center gap-2">
        {user.social.youtube && (
          <a
            href={user.social.youtube}
            className="w-8 h-8 bg-red-600 hover:bg-red-700 rounded-lg flex items-center justify-center transition-colors"
          >
            <Youtube className="w-4 h-4 text-white fill-white" />
          </a>
        )}
        {user.social.instagram && (
          <a
            href={user.social.instagram}
            className="w-8 h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-lg flex items-center justify-center transition-opacity"
          >
            <Instagram className="w-4 h-4 text-white" />
          </a>
        )}
        {user.social.tiktok && (
          <a
            href={user.social.tiktok}
            className="w-8 h-8 bg-white hover:bg-gray-100 rounded-lg flex items-center justify-center transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
            </svg>
          </a>
        )}
      </div>
    </div>
  );

  // --- Example Users Array ---
  const users = [
    {
      name: "Maria Fernanda",
      role: "Premium User",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop",
      bio: [
        { label: "My Role", value: "Beatmaker" },
        { label: "Favorite Artists", value: "Ninho, Travis Scott, Metro Boomin" },
        { label: "Software/Equipment", value: "Ableton" },
        { label: "City/Region", value: "California, USA" }
      ],
      social: {
        youtube: "#",
        instagram: "#",
        tiktok: "#"
      }
    },
    {
      name: "Maria Fernanda",
      role: "Premium User",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop",
      bio: [
        { label: "My Role", value: "Beatmaker" },
        { label: "Favorite Artists", value: "Ninho, Travis Scott, Metro Boomin" },
        { label: "Software/Equipment", value: "Ableton" },
        { label: "City/Region", value: "California, USA" }
      ],
      social: {
        youtube: "#",
        instagram: "#",
        tiktok: "#"
      }
    },
    {
      name: "John Doe",
      role: "Free User",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      bio: [
        { label: "My Role", value: "Producer" },
        { label: "Favorite Artists", value: "Drake, Metro Boomin" },
        { label: "Software/Equipment", value: "FL Studio" },
        { label: "City/Region", value: "New York, USA" }
      ],
      social: {
        youtube: "#",
        instagram: "#",
        tiktok: "#"
      }
    },
    {
      name: "John Doe",
      role: "Free User",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      bio: [
        { label: "My Role", value: "Producer" },
        { label: "Favorite Artists", value: "Drake, Metro Boomin" },
        { label: "Software/Equipment", value: "FL Studio" },
        { label: "City/Region", value: "New York, USA" }
      ],
      social: {
        youtube: "#",
        instagram: "#",
        tiktok: "#"
      }
    },
    {
      name: "Maria Fernanda",
      role: "Premium User",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop",
      bio: [
        { label: "My Role", value: "Beatmaker" },
        { label: "Favorite Artists", value: "Ninho, Travis Scott, Metro Boomin" },
        { label: "Software/Equipment", value: "Ableton" },
        { label: "City/Region", value: "California, USA" }
      ],
      social: {
        youtube: "#",
        instagram: "#",
        tiktok: "#"
      }
    },
    {
      name: "Maria Fernanda",
      role: "Premium User",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop",
      bio: [
        { label: "My Role", value: "Beatmaker" },
        { label: "Favorite Artists", value: "Ninho, Travis Scott, Metro Boomin" },
        { label: "Software/Equipment", value: "Ableton" },
        { label: "City/Region", value: "California, USA" }
      ],
      social: {
        youtube: "#",
        instagram: "#",
        tiktok: "#"
      }
    },
    {
      name: "John Doe",
      role: "Free User",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      bio: [
        { label: "My Role", value: "Producer" },
        { label: "Favorite Artists", value: "Drake, Metro Boomin" },
        { label: "Software/Equipment", value: "FL Studio" },
        { label: "City/Region", value: "New York, USA" }
      ],
      social: {
        youtube: "#",
        instagram: "#",
        tiktok: "#"
      }
    },
    {
      name: "John Doe",
      role: "Free User",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      bio: [
        { label: "My Role", value: "Producer" },
        { label: "Favorite Artists", value: "Drake, Metro Boomin" },
        { label: "Software/Equipment", value: "FL Studio" },
        { label: "City/Region", value: "New York, USA" }
      ],
      social: {
        youtube: "#",
        instagram: "#",
        tiktok: "#"
      }
    },
    
    // Add more users here
  ];

  // --- Main Render ---
  return (
    <div className="p-6 bg-[#121212] min-h-screen">
      <h1 className="text-white text-2xl font-bold mb-6">User Profiles</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user, idx) => (
          <UserProfileCard key={idx} user={user} />
        ))}
      </div>
    </div>
  );
}

export default PublicDashboard