//import { BrowserRouter as Router, Routes, Route, } from 'react-router-dom';
import React from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DatabaseProvider } from "./context/DatabaseContext";
import LandingPage from "./pages/LandingPage";
// import StudentLogin from "./pages/StudentLogin";
// import PublicDashboard from "./pages/PublicDashboard";
// import React from "react";

// import { StudentProvider } from "./context/StudentContext";
// import AdminLogin from "./pages/AdminLogin";
// import AdminDashbord from "./pages/AdminDashbord";
// import FullstackStudents from "./pages/FullstackStudents";
// import StudentDetails from "./pages/StudentDetails";
// import Navbar from "./components/Navbar";
// import PublicProfile from "./pages/PublicProfile";

// import StudentDashboard from "./pages/StudentDashboard";
// import FullStackProgramTrack from "./pages/FullStackProgramTrack";
// import DigitalLiteracyProgramTrack from "./pages/DigitalLiteracyProgramTrack";

// 👈 THE LAYOUTS ARE IMPORTED HERE
import AdminLayout from "./components/layout/AdminLayout";
import PublicLayout from "./components/layout/PublicLayout";
import StudentLayout from "./components/layout/StudentLayout";

// --- ADMIN PORTAL ---
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminCourseDatabase from "./pages/admin/AdminCourseDatabase";
import AdminStudentProfile from "./pages/admin/AdminStudentProfile";

// --- STUDENT PORTAL ---
import StudentLogin from "./pages/student/StudentLogin";
import StudentDashboard from "./pages/student/StudentDashboard";

// --- PUBLIC/RECRUITER PORTAL ---
import PublicBrochure from "./pages/public/PublicBrochure";
import PublicCohortList from "./pages/public/PublicCohortList";
import PublicPortfolio from "./pages/public/PublicPortfolio";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          {/* <Route path="/student" element={<StudentLogin />} />
          <Route path="/StudentLogin" element={<StudentLogin />} />
          <Route path="/PublicDashboard" element={<PublicDashboard />} />
          <Route path="/StudentDashboard" element={<StudentDashboard />} /> */}

          {/* <Route path="/AdminLogin" element={<AdminLogin />} /> */}
          {/* <Route path="/next-section" element={<AdminDashbord />} /> */}
          {/* <Route
            path="/students/frontend" element={<FullStackProgramTrack />}
          /> */}
          {/* <Route path="/students/Digital Marketing"
            element={<DigitalLiteracyProgramTrack />}
          /> */}
        </Routes>

        <DatabaseProvider>
          <Routes>
            {/* <Route path="/login" element={<AdminLogin />} /> */}

            {/* Protected Admin Routes (Wrapped with Navbar) */}
            {/* <Route path="/public/student/:id" element={<PublicProfile />} />
            <Route
              path="/*"
              element={
                <>
                  <Navbar />
                  <Routes>
                    <Route path="/dashboard" element={<AdminDashbord />} />
                    <Route
                      path="/students/fullstack"
                      element={<FullstackStudents />}
                    />
                    <Route path="/student/:id" element={<StudentDetails />} />
                  </Routes>
                </>
              }


            /> */}

            {/* PUBLIC / RECRUITER ROUTES */}
            <Route element={<PublicLayout />}>
              <Route path="/public" element={<PublicBrochure />} />
              <Route
                path="/public/cohort/:courseKey"
                element={<PublicCohortList />}
              />
              <Route
                path="/public/student/:courseKey/:id"
                element={<PublicPortfolio />}
              />
            </Route>

            {/* STUDENT ROUTES */}
            
              <Route path="/student" element={<StudentLogin />} />
              <Route element={<StudentLayout />}>
              <Route
                path="/student/:courseKey/:id"
                element={<StudentDashboard />}
              />
            </Route>

            {/* ADMIN ROUTES */}
            
              <Route path="/admin" element={<AdminLogin />} />
              <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route
                path="/admin/database/:courseKey"
                element={<AdminCourseDatabase />}
              />
              <Route
                path="/admin/student/:courseKey/:id"
                element={<AdminStudentProfile />}
              />
            </Route>

            {/* 404 FALLBACK */}
            <Route
              path="*"
              element={
                <div>
                  <h1>404</h1>
                  <p>System Sector Not Found</p>
                  <button onClick={() => (window.location.href = "/")}>
                    Return to Gateway
                  </button>
                </div>
              }
            />
          </Routes>
        </DatabaseProvider>
      </BrowserRouter>
    </div>
  );
};

export default App;
