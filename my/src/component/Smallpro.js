import { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import { UserIcon, Cog6ToothIcon,  ArrowRightOnRectangleIcon } from "@heroicons/react/24/outline";

export default function Smallpro() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="relative inline-block text-left">
      {/* Avatar Button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-full overflow-hidden border border-gray-400"
      >
        <img
          src="/new.JPG" // replace with your profile image path
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 z-50">
          {/* User Info */}
          <div className="p-4 border-b border-gray-100">
            <p className="font-semibold text-gray-800">PIYUSH</p>
            <p className="text-sm text-gray-500">TEAM LEADER</p>
          </div>

          {/* Menu Items */}
          <div className="flex flex-col">
            <button
              onClick={() => {
                navigate("/profile");
                setOpen(false);
              }}
              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-gray-700"
            >
              <UserIcon className="w-5 h-5" /> Edit profile
            </button>
            <button className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-gray-700">
              <Cog6ToothIcon className="w-5 h-5" /> Account settings
            </button>
          <Link to="/profile">
  <button
    onClick={() => setOpen(false)}
    className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-gray-700"
  >
    <UserIcon className="w-5 h-5" /> Edit profile
  </button>
</Link>

          </div>

          <div className="border-t border-gray-100 mt-2">
            <button className="flex items-center gap-3 px-4 py-2 w-full text-left hover:bg-gray-50 text-red-600">
              <ArrowRightOnRectangleIcon className="w-5 h-5" /> Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
