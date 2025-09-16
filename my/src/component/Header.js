import React from 'react';
import Smallpro from './Smallpro';
import {
  ArrowRightOnRectangleIcon,
  BellIcon,
  Bars3Icon,
} from '@heroicons/react/24/solid';


const Header = ({ toggleSidebar }) => {
  const handleLogout = () => {
    console.log('User logged out');
  };

  return (
    <div className="flex items-center justify-between bg-gray-100/90 dark:bg-gray-800/90 px-6 py-4 shadow-md">
      {/* Left Side: Hamburger Menu on Mobile */}
      <div className="flex items-center gap-4">
        <button
          className="md:hidden text-black dark:text-white"
          onClick={toggleSidebar}
        >
          <Bars3Icon className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        MANAGER
        </h1>
      </div>

      {/* Right side: Notification, Profile, and Logout */}
      <div className="flex items-center gap-4">
        {/* Notification button */}
        <button
          className="relative hover:text-yellow-400 transition border border-black rounded-full p-1"
          onClick={() => console.log('Notifications clicked')}
        >
          <BellIcon className="w-5 h-5 text-black dark:text-white" />
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>

        {/* ✅ Profile dropdown (Smallpro) */}
        <Smallpro />

        {/* Logout button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Header;
