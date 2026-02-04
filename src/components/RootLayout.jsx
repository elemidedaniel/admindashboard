import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const RootLayout = () => {
  return (
    <div
      className="
        flex gap-6 p-6 min-h-screen w-full
        bg-gray-50 dark:bg-gray-950
        transition-colors duration-300
      "
    >
      <Sidebar />

      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;
