import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  BarChart3,
  CreditCard,
  Users,
  FileText,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import profileImg from '../assets/react.png'

const Sidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Init theme from html or localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const html = document.documentElement;
    const isDark = html.classList.toggle("dark");
    setDarkMode(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  // Close sidebar on link click (mobile)
  const handleLinkClick = () => {
    setSidebarOpen(false);
  };

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="fixed bottom-4 left-4 z-50 p-3 bg-blue-600 text-white rounded-full shadow-lg md:hidden hover:bg-blue-700 transition"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu size={24} />
      </button>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen
          w-64 md:w-48 lg:w-64
          bg-white dark:bg-gray-900
          shadow-lg md:shadow-sm
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:relative md:translate-x-0
          md:rounded-2xl
          flex flex-col
        `}
      >
        {/* Close button (mobile) */}
        <div className="flex justify-end md:hidden p-4">
          <button
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        {/* Logo */}
        <div className="mb-8 px-5">
          <h1 className="text-xl font-bold text-gray-800 py-3 dark:text-white">
            Cloud<span className="text-blue-600">Desk</span>
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col px-5 space-y-2">
          <NavItem to="/" icon={<LayoutDashboard size={18} />} label="Dashboard" onClick={handleLinkClick} />
          <NavItem to="/data-table" icon={<BarChart3 size={18} />} label="Data Table" onClick={handleLinkClick} />
          <NavItem to="/insights" icon={<Users size={18} />} label="Insights" onClick={handleLinkClick} />
          <NavItem to="/sales-chart" icon={<CreditCard size={18} />} label="Sales Chart" onClick={handleLinkClick} />
          <NavItem to="/stats-cards" icon={<FileText size={18} />} label="Stats Cards" onClick={handleLinkClick} />
        </nav>

        {/* Bottom section */}
        <div className="px-5 py-4 border-t border-gray-200 dark:border-gray-800">
          {/* Theme toggle */}
          <button
            onClick={toggleDarkMode}
            className="w-full mb-4 flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium
                       bg-gray-100 dark:bg-gray-800
                       text-gray-700 dark:text-gray-200
                       hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            <span>{darkMode ? "Dark Mode" : "Light Mode"}</span>
            {darkMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* User */}
          <div className="flex items-center gap-3 mb-3">
            <img
              src={profileImg}
              alt="User"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="text-sm font-semibold text-gray-800 dark:text-white">
                Elemide Daniel
              </p>
              <p className="text-xs text-gray-500">Sales Manager</p>
            </div>
          </div>

          {/* Logout */}
          <button className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 transition">
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

// NavItem
const NavItem = ({ to, icon, label, onClick }) => (
  <NavLink
    to={to}
    end={to === "/"}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors
       ${
         isActive
           ? "bg-blue-600 text-white dark:bg-blue-500"
           : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
       }`
    }
  >
    {icon}
    <span>{label}</span>
  </NavLink>
);

export default Sidebar;
