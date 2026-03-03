// import React from "react";
// import { Code, Cloud, Palette } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const AdminDashbord = () => {
//   const navigate = useNavigate();

//   const tracks = [
//     {
//       title: "Frontend Web Development",
//       students: "142 Active Students",
//       icon: Code,
//       path: "/students/frontend",
//     },
//     {
//       title: "Backend & Cloud Engineering",
//       students: "89 Active Students",
//       icon: Cloud,
//       path: "/students/Backend",
//     },
//     {
//       title: "Digiral Marketing",
//       students: "89 Active Students",
//       icon: Cloud,
//       path: "/students/Digital Marketing",
//     },
//     {
//       title: "UI/UX Product Design",
//       students: "64 Active Students",
//       icon: Palette,
//       path: "/students/UI/UX",
//     },
//     {
//       title: "Frontend Web Development",
//       students: "142 Active Students",
//       icon: Code,
//       path: "/students/frontend",
//     },
//     {
//       title: "Backend & Cloud Engineering",
//       students: "89 Active Students",
//       icon: Cloud,
//       path: "/students/Backend",
//     },
//     {
//       title: "Digiral Marketing",
//       students: "89 Active Students",
//       icon: Cloud,
//       path: "/students/Digiral Marketing",
//     },
//     {
//       title: "UI/UX Product Design",
//       students: "64 Active Students",
//       icon: Palette,
//       path: "/students/UI/UX",
//     },
//     {
//       title: "Frontend Web Development",
//       students: "142 Active Students",
//       icon: Code,
//       path: "/students/frontend",
//     },
//     {
//       title: "Backend & Cloud Engineering",
//       students: "89 Active Students",
//       icon: Cloud,
//       path: "/students/Backend",
//     },
//     {
//       title: "Digiral Marketing",
//       students: "89 Active Students",
//       icon: Cloud,
//       path: "/students/Digiral Marketing",
//     },
//     {
//       title: "Frontend Web Development",
//       students: "142 Active Students",
//       icon: Code,
//       path: "/students/frontend",
//     },
//     {
//       title: "Backend & Cloud Engineering",
//       students: "89 Active Students",
//       icon: Cloud,
//       path: "/students/Backend",
//     },
//     {
//       title: "Digiral Marketing",
//       students: "89 Active Students",
//       icon: Cloud,
//       path: "/students/Digiral Marketing",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 flex items-center justify-center px-6 py-16">
//       <div className="w-full max-w-6xl">
//         {/* Title */}
//         <h2 className="text-4xl font-bold text-center text-slate-800 mb-14">
//           Select a Program Track
//         </h2>

//         {/* Grid - 6 Column Layout */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
//           {tracks.map((track, index) => {
//             const Icon = track.icon;

//             return (
//               <div
//                 key={index}
//                 onClick={() => navigate(track.path)}
//                 className="lg:col-span-3 bg-white/80 backdrop-blur-md border border-slate-200 rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group"
//               >
//                 {/* Icon */}
//                 <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
//                   <Icon className="w-8 h-8 text-white" />
//                 </div>

//                 {/* Title */}
//                 <h3 className="text-xl font-semibold text-slate-900 mb-2">
//                   {track.title}
//                 </h3>

//                 {/* Students */}
//                 <p className="text-sm text-slate-500 mb-6">{track.students}</p>

//                 {/* Button */}
//                 <div className="w-full">
//                   <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-medium py-3 rounded-xl text-center shadow-md group-hover:shadow-lg transition">
//                     View Students
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashbord;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import { Database, Layers, Palette, Sparkles, Layout } from "lucide-react";

export default function AdminDashboard() {
  const [jd, setJd] = useState("");
  const navigate = useNavigate();

  const handleAIProcess = () => {
    if (jd) {
      navigate("/students/fullstack", { state: { initialJd: jd } });
    }
  };

  const courses = [
    { title: "Frontend Development", icon: Layout, route: null, students: 45 },
    { title: "Backend Engineering", icon: Database, route: null, students: 38 },
    {
      title: "Fullstack Development",
      icon: Layers,
      route: "/students/fullstack",
      students: 20,
    },
    { title: "UI/UX Design", icon: Palette, route: null, students: 32 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-16 max-w-3xl">
        <h1 className="text-4xl font-extrabold text-white tracking-tight mb-4">
          Intelligent Talent Matching
        </h1>
        <p className="text-slate-400 mb-8 text-lg">
          Paste a job description below. Our AI will instantly scan, rank, and
          match the best technical candidates from your active cohorts.
        </p>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-slate-900 rounded-2xl border border-slate-700/50 p-2 shadow-2xl">
            <textarea
              rows="2"
              className="w-full bg-transparent text-slate-200 px-4 py-3 focus:outline-none placeholder:text-slate-500 resize-none"
              placeholder="e.g., Looking for a developer with React, Node.js, and MongoDB experience..."
              value={jd}
              onChange={(e) => setJd(e.target.value)}
            />
            <button
              onClick={handleAIProcess}
              className="mx-2 bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-xl transition-colors shadow-lg flex-shrink-0"
            >
              <Sparkles className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-semibold text-white mb-6">Browse Cohorts</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {courses.map((course, idx) => {
          const Icon = course.icon;
          return (
            <Card
              key={idx}
              onClick={() =>
                course.route
                  ? navigate(course.route)
                  : alert("For this demo, only Fullstack is active.")
              }
            >
              <div className="w-12 h-12 bg-slate-900/80 rounded-xl flex items-center justify-center mb-6 border border-slate-700">
                <Icon className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-200 mb-1">
                {course.title}
              </h3>
              <p className="text-sm font-medium text-slate-500">
                {course.students} Active Students
              </p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
