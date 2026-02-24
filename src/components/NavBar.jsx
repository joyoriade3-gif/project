import React from 'react';

const NavBar = () => {
  return (
    <nav className="flex items-center justify-between py-4 px-8 bg-white shadow-sm sticky top-0 z-50">
      {/* Logo Section */}
      <div className='flex items-center gap-3 cursor-pointer group'>
        <img
          src="https://appclick.ng/assets/img/appclick-academy-logo-best-tech-training-center-in-ibadan-lagos-nigeria.png"
          alt="logo"
          className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
        />
        <h2 className="font-bold text-xl text-blue-900 tracking-tight">
          Appclick <span className="text-blue-600">ICT</span>
        </h2>
      </div>
    </nav>
  );
};

export default NavBar;