import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import PublicDashboard from "./pages/PublicDashboard";
import StudentProfile from "./pages/StudentProfile";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/PublicDashboard" element={<PublicDashboard />} />
        <Route path="/StudentProfile/:id" element={<StudentProfile />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;