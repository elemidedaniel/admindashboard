// const TodayDate = () => {
//   // Function to get the ordinal suffix for a day
//   const getOrdinal = (day) => {
//     if (day > 3 && day < 21) return "th"; // 4-20 are 'th'
//     switch (day % 10) {
//       case 1: return "st";
//       case 2: return "nd";
//       case 3: return "rd";
//       default: return "th";
//     }
//   };

//   const today = new Date();
//   const day = today.getDate();
//   const weekDay = today.toLocaleString("en-US", { weekday: "short" }); // e.g., Wed
//   const year = today.getFullYear();
//   const formattedDate = `${day}${getOrdinal(day)} ${weekDay} ${year}`;
// };

import { Search, Bell, ChevronDown, ChartBar } from "lucide-react";
import profileImg from '../assets/react.png'

const TopBar = ({ title = "Dashboard" }) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-[72px] px-6 rounded-2xl shadow-sm
      bg-white dark:bg-gray-900 transition-colors"
    >
      {/* Left: Title */}
      <div>
        <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
          {title}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="flex gap-3">
          <button className="relative w-10 h-10 flex items-center justify-center
            bg-white dark:bg-gray-800 rounded-xl shadow-sm
            hover:bg-gray-50 dark:hover:bg-gray-700 transition"
          >
            <Bell size={18} className="text-gray-600 dark:text-gray-200" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <button className="relative w-10 h-10 flex items-center justify-center
            bg-white dark:bg-gray-800 rounded-xl shadow-sm
            hover:bg-gray-50 dark:hover:bg-gray-700 transition"
          >
            <ChartBar size={18} className="text-gray-600 dark:text-gray-200" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>

        {/* User */}
        <div className="flex items-center gap-3
          bg-white dark:bg-gray-800 h-10 px-3 rounded-xl shadow-sm
          cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition"
        >
          <img
            src={profileImg}
            alt="User"
            className="w-8 h-8 rounded-full"
          />
          <div className="text-sm leading-tight hidden sm:block">
            <p className="font-medium text-gray-800 dark:text-gray-100">
               Elemide Daniel
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Sales Manager
            </p>
          </div>
          <ChevronDown size={16} className="text-gray-400 dark:text-gray-300" />
        </div>
      </div>
    </header>
  );
};

export default TopBar;

