import React from 'react'
import NavBar from './components/NavBar'
import SideBar from './components/SideBar'
import LandingSection from './components/LandingSection'

const App = () => {
   return (
    <>
      <div className="h-screen flex flex-col overflow-hidden">
        
        {/* Navbar */}
        <NavBar/>

        {/* Main Area */}
        <div className="flex flex-1 overflow-hidden">
          <SideBar />
          <div className="flex-1 overflow-hidden">
            <LandingSection />
          </div>
        </div>
      </div>
    </>
  );
}

export default App