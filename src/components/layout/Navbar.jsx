import React, { useState } from "react";
import {
  Menu,
  Moon,
  Sun,
  Bell,
  ChevronDown,
  User,
  LogOut,
  Search,
} from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import { useAuth } from "../../hooks/useAuth";

const Navbar = ({ onMenuClick, isDark }) => {
  const { user, logout } = useAuth();
  const { toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const notifications = [
    { id: 1, message: "New user signup", time: "5 min ago" },
    { id: 2, message: "Payment received", time: "1 hour ago" },
    { id: 3, message: "Plan upgrade", time: "2 hours ago" },
  ];

  return (
    <nav
      className={`sticky top-0 z-20 border-b ${
        isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-4 lg:px-6">
        <button onClick={onMenuClick} className="lg:hidden">
          <Menu size={24} />
        </button>

        <div className="flex-1 mx-4 max-w-md">
          <div
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
              isDark
                ? "bg-gray-700 border-gray-600"
                : "bg-gray-100 border-gray-300"
            }`}
          >
            <Search size={18} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search users, plans..."
              className={`flex-1 bg-transparent outline-none ${
                isDark
                  ? "text-white placeholder-gray-400"
                  : "text-gray-900 placeholder-gray-500"
              }`}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg relative"
            >
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-600 rounded-full" />
            </button>
            {notificationsOpen && (
              <div
                className={`absolute right-0 mt-2 w-80 rounded-lg border shadow-lg ${
                  isDark
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                }`}
              >
                <div className="p-4 border-b border-gray-700">
                  <p className="font-bold">Notifications</p>
                </div>
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-4 border-b border-gray-700 hover:bg-gray-700 cursor-pointer"
                  >
                    <p className="text-sm font-medium">{n.message}</p>
                    <p
                      className={`text-xs ${
                        isDark ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {n.time}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                isDark ? "hover:bg-gray-700" : "hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">{user?.avatar}</span>
              <ChevronDown size={16} />
            </button>
            {profileOpen && (
              <div
                className={`absolute right-0 mt-2 w-64 rounded-lg border shadow-lg ${
                  isDark
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                }`}
              >
                <div className="p-4 border-b border-gray-700">
                  <p className="font-bold">{user?.name}</p>
                  <p className="text-sm text-gray-500">{user?.email}</p>
                  <p className="text-xs text-gray-500 mt-1">{user?.role}</p>
                </div>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-700 flex items-center gap-2">
                  <User size={16} /> Profile
                </button>
                <button
                  onClick={() => {
                    logout();
                    setProfileOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-red-600 hover:text-white flex items-center gap-2 text-red-600"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
