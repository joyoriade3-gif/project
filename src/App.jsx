import React from 'react';
import {Routes, Route} from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from "./pages/Dashboard";
import RegisterationPage from './pages/RegisterationPage';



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
      <>
        <Routes>
          <Route path='/' element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </>
  );
};

export default App;