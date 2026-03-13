import { Outlet } from "react-router-dom";
import { Sidebar } from "../sidebar/sidebar";
import { Header } from "../header/header";
import { useState } from "react";
import "./layout.scss"
import PeteChatbot from "../../features/pete/PeteChatbot";
import GuideTour from "./GuideTour/GuideTour";

const Layout: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(prev => !prev);
  };

  return (
    <div className="app-container flex">
      {/* Sidebar */}
      <Sidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} />
      <PeteChatbot />
      {/* <GuideTour /> */}

      {/* Main content area */}
      <div className={`main-content flex-1 flex flex-col ${isCollapsed ? "sidebar-collapsed" : ""}`}>
        {/* Header is at the top */}
        <Header toggleSidebar={toggleSidebar} />

        {/* Page content */}
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
