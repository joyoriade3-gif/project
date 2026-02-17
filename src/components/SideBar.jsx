
import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { IoIosPeople } from "react-icons/io";
import { MdAdminPanelSettings } from "react-icons/md";
import { PiStudentBold } from "react-icons/pi";


const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: "Admin Dashboard", icon: <MdAdminPanelSettings /> },
    { name: "Student Dashboard", icon: <PiStudentBold /> }, 
    { name: "People Dashboard", icon: <IoIosPeople /> },
  ];

  return (
  <div
    className={`h-fill bg-blue-900 text-white flex flex-col transition-all duration-300 ${
      isOpen ? "w-60" : "w-16"
    }`}
  >
    <div className="flex items-center justify-between p-4">
      {isOpen && <h1 className="text-2xl font-bold">Appclick Dashboard</h1>}
      <button
        className="text-white text-2xl focus:outline-none hover:cursor-pointer"
        onClick={toggleSidebar}
      >
        <FaBars />
      </button>
    </div>

    <ul className="flex-1 mt-6 flex flex-col gap-8 items-center">
      {menuItems.map((item, idx) => ( 
        <li
          key={idx}
          className={`flex items-center gap-5 ${
            isOpen ? "justify-start px-4" : "justify-center"
          } p-4 hover:bg-blue-700 cursor-pointer transition-colors`}
        >
          <span className="text-xl">{item.icon}</span>
          {isOpen && <span>{item.name}</span>}
        </li>
      ))}
    </ul>

    <div className="p-4 text-center text-gray-300 text-sm">
      {isOpen ? "© 2026 Appclick ICT" : "© 2026"}
    </div>
  </div>
);
}


export default SideBar


