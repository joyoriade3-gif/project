import React from 'react';
import {Routes, Route} from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from "./pages/Dashboard";
import PublicDashboard from "./pages/PublicDashboard";
import StudentProfile from "./pages/StudentProfile";
import RegisterationPage from './pages/RegisterationPage';
import LoginPage from './pages/LoginPage';
import StudentHireLogin from './pages/StudentHireLogin';


const App = () => {
  return (
      <>
        <Routes>
          <Route path='/' element={<LandingPage />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/register' element={<RegisterationPage />} />
          <Route path="/Forms" element={<StudentHireLogin />} />
          <Route path="/PublicDashboard" element={<PublicDashboard />} />
          <Route path="/StudentProfile" element={<StudentProfile />} />
          <Route path='/register' element={<PublicDashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/PublicDashboard" element={<PublicDashboard />} />
          <Route path="/StudentProfile/:id" element={<StudentProfile />} />
        </Routes>
      </>
  );
};

export default App;