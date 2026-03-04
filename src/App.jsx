//import { BrowserRouter as Router, Routes, Route, } from 'react-router-dom';
import React from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DatabaseProvider } from "./context/DatabaseContext";
import LandingPage from "./pages/LandingPage";

import AdminLayout from "./components/layout/AdminLayout";
import PublicLayout from "./components/layout/PublicLayout";
import StudentLayout from "./components/layout/StudentLayout";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminCourseDatabase from "./pages/admin/AdminCourseDatabase";
import AdminStudentProfile from "./pages/admin/AdminStudentProfile";

import StudentLogin from "./pages/student/StudentLogin";
import StudentDashboard from "./pages/student/StudentDashboard";

import PublicBrochure from "./pages/public/PublicBrochure";
import PublicCohortList from "./pages/public/PublicCohortList";
import PublicPortfolio from "./pages/public/PublicPortfolio";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>

        <DatabaseProvider>
          <Routes>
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

            <Route path="/student" element={<StudentLogin />} />
            <Route element={<StudentLayout />}>
              <Route
                path="/student/:courseKey/:id"
                element={<StudentDashboard />}
              />
            </Route>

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
