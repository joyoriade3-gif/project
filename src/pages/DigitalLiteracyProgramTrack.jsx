// import React from "react";
// import { Star } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const DigitalLiteracyProgramTrack = () => {
//   const students = new Array(6).fill({
//     name: "Jane Dra",
//     role: "Frontend Dev",
//     rating: 4,
//   });

//   return (
//     <div className="min-h-screen bg-gray-100 p-10">
//       <h1 className="text-3xl font-bold text-center mb-10">
//         Frontend Web Development Students
//       </h1>

//       <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//         {students.map((student, index) => (
//           <StudentCard key={index} student={student} />
//         ))}
//       </div>
//     </div>
//   );
// };
// function StudentCard({ student }) {
//   const navigate = useNavigate();

//   return (
//     <div
//       onClick={() => navigate("/next-section")}
//       className="bg-white rounded-xl shadow-md p-6 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer"
//     >
//       <div className="flex items-center gap-4">
//         <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
//           JD
//         </div>

//         <div>
//           <h2 className="font-semibold text-lg">{student.name}</h2>
//           <p className="text-gray-500 text-sm">{student.role}</p>
//         </div>
//       </div>

//       <div className="my-4 border-t border-gray-200"></div>

//       <div className="flex items-center justify-between mb-4">
//         <div className="flex gap-1">
//           {[...Array(5)].map((_, i) => (
//             <Star
//               key={i}
//               size={18}
//               className={
//                 i < student.rating
//                   ? "fill-yellow-400 text-yellow-400"
//                   : "text-gray-300"
//               }
//             />
//           ))}
//         </div>

//         <button
//           onClick={(e) => e.stopPropagation()}
//           className="text-blue-600 text-sm hover:underline"
//         >
//           Edit Rating
//         </button>
//       </div>

//       <button
//         onClick={(e) => e.stopPropagation()}
//         className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded-md font-medium hover:opacity-90 transition"
//       >
//         Match with Job
//       </button>
//     </div>
//   );
// }

// export default DigitalLiteracyProgramTrack;
