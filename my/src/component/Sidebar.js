import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRightOnRectangleIcon,
  DocumentTextIcon,
  ClipboardDocumentCheckIcon,
  PlusCircleIcon,
  LifebuoyIcon,
  ClockIcon,
  ChartBarIcon,
  CheckCircleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

const Sidebar = ({ isOpen, setIsOpen, onSelectApiHistory, onNavigate }) => {
  const location = useLocation();

  // Optional: to highlight active link
  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    console.log('Logged out');
    // Add your logout logic here
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar container */}
      <div
        className={`fixed md:static z-40 transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 transition-transform duration-300 ease-in-out 
        w-64 bg-gray-100/90 dark:bg-gray-800/90 p-6 shadow-md h-full flex flex-col justify-between text-gray-800 dark:text-white`}
      >
        {/* Close button for mobile */}
        <div className="md:hidden flex justify-end mb-4">
          <button onClick={() => setIsOpen(false)}>
            <XMarkIcon className="w-6 h-6 text-black dark:text-white" />
          </button>
        </div>

        {/* Sidebar content */}
        <div>
          {/* Logo or Title */}
          <div className="flex flex-col items-center mb-6">
            <h2 className="text-xl font-semibold">MANAGER</h2>
          </div>

          {/* Divider */}
          <hr className="mb-4 border-gray-300 dark:border-gray-600" />

          {/* Navigation links */}
          <nav className="flex flex-col gap-2 font-medium">
         <Link to="/apihis">
  <button
    onClick={() => setIsOpen(false)}
    className="flex items-center gap-2 px-3 py-2 rounded-md hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer"
  >
    <ClockIcon className="w-5 h-5" />
    API HISTORY
  </button>
</Link>

            <Link
             
            
              className={`flex items-center gap-2 px-3 py-2 rounded-md hover:text-blue-600 dark:hover:text-blue-400 transition 
            `}
            >
              <CheckCircleIcon className="w-5 h-5" />
              TASKS
            </Link>

       <Link
  to="/task"
  onClick={() => {
    onNavigate?.();
    setIsOpen(false);
  }}
  className={`flex items-center gap-2 px-3 py-2 rounded-md hover:text-blue-600 dark:hover:text-blue-400 transition ${
    isActive("/task") ? "text-blue-600 font-semibold" : ""
  }`}
>
  <PlusCircleIcon className="w-5 h-5" />
  NEW TASK
</Link>

<Link
  to="/leave"
  onClick={() => {
    onNavigate?.();
    setIsOpen(false);
  }}
  className={`flex items-center gap-2 px-3 py-2 rounded-md hover:text-blue-600 dark:hover:text-blue-400 transition ${
    isActive("/leave") ? "text-blue-600 font-semibold" : ""
  }`}
>
  <DocumentTextIcon className="w-5 h-5" />
  LEAVE
</Link>

            <div
              onClick={() => {
                onNavigate?.();
                setIsOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-md hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer"
            >
              <ClipboardDocumentCheckIcon className="w-5 h-5" />
              TEAM LEADER LEAVE
            </div>

            <div
              onClick={() => {
                onNavigate?.();
                setIsOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-md hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer"
            >
              <ChartBarIcon className="w-5 h-5" />
              REPORTS
            </div>

          <Link
  to="/support"
  onClick={() => {
    onNavigate?.();
    setIsOpen(false);
  }}
  className={`flex items-center gap-2 px-3 py-2 rounded-md hover:text-blue-600 dark:hover:text-blue-400 transition ${
    isActive("/support") ? "text-blue-600 font-semibold" : ""
  }`}
>
  <LifebuoyIcon className="w-5 h-5" />
  SUPPORT
</Link>
          </nav>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-600 px-3 py-2 mt-2 rounded-md hover:bg-red-100 dark:hover:bg-red-900 transition"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5" />
          Logout
        </button>
      </div>
    </>
  );
};

export default Sidebar;
