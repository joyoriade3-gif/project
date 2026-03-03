import React from "react";
import { MapPin, Mail, Briefcase, Star } from "lucide-react";

const StudentDashboard = () => {
  const users = [
    {
      name: "Maria Fernanda",
      role: "UI/UX Designer",
      location: "California, USA",
      email: "maria@email.com",
      experience: "3+ Years Experience",
      rating: 4.8,
      avatar:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop",
    },
    {
      name: "John Doe",
      role: "Frontend Developer",
      location: "New York, USA",
      email: "john@email.com",
      experience: "2+ Years Experience",
      rating: 4.5,
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop",
    },
    // Add more students here...
  ];

  return (
    <div className="min-h-screen bg-[#0f1115] flex flex-col items-center justify-start px-6 py-16">
      <h1 className="text-3xl text-white font-bold mb-10">Student Dashboard</h1>

      <div className="w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {users.map((user, idx) => (
          <StudentCard key={idx} user={user} />
        ))}
      </div>
    </div>
  );
};

function StudentCard({ user }) {
  return (
    <div className="bg-[#161a22] border border-[#222631] rounded-3xl shadow-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
      <div className="relative w-32 h-32 rounded-full p-1 bg-gradient-to-br from-blue-500 to-indigo-600">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-full h-full rounded-full object-cover"
        />
        <span className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 border-2 border-[#161a22] rounded-full"></span>
      </div>

      <h2 className="text-xl font-semibold text-white mt-4">{user.name}</h2>
      <p className="text-gray-400 text-sm">{user.role}</p>

      <div className="flex items-center gap-1 mt-2 text-yellow-400">
        <Star size={16} fill="currentColor" />
        <span className="text-white text-sm">{user.rating}</span>
      </div>

      <div className="mt-4 w-full grid grid-cols-1 gap-3">
        <InfoCard
          icon={<Briefcase size={16} />}
          label="Experience"
          value={user.experience}
        />
        <InfoCard
          icon={<MapPin size={16} />}
          label="Location"
          value={user.location}
        />
        <InfoCard icon={<Mail size={16} />} label="Email" value={user.email} />
      </div>
    </div>
  );
}

function InfoCard({ icon, label, value }) {
  return (
    <div className="bg-[#1c212c] border border-[#2a2f3a] rounded-2xl p-3 flex items-center gap-2">
      <div className="text-blue-500">{icon}</div>
      <div className="flex flex-col text-left">
        <span className="text-gray-400 text-xs">{label}</span>
        <span className="text-white text-sm font-medium">{value}</span>
      </div>
    </div>
  );
}

export default StudentDashboard;
