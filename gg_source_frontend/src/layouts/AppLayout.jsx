import React, { useState, useEffect, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { FaUserCircle, FaKey } from 'react-icons/fa'; 

function AppLayout({ header = null }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef();

  // New state to sync sidebar expand/collapse
  const [sidebarExpanded, setSidebarExpanded] = useState(true);

  useEffect(() => {
    if (!profileOpen) return;

    const handleClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [profileOpen]);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 font-sans antialiased">
      {/* Sidebar Fixed */}
      <div className="fixed h-screen">
        <Sidebar expanded={sidebarExpanded} setExpanded={setSidebarExpanded} />
      </div>

      {/* Main Area */}
      <div
        className={`flex-1 flex flex-col overflow-y-auto transition-all duration-300 ${
          sidebarExpanded ? 'ml-64' : 'ml-18'
        }`}
      >
        {/* Navbar */}
        <Navbar sidebarExpanded={sidebarExpanded} />

        {/* Optional Header */}
        {header && (
          <header className="bg-white shadow">
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
              {header}
            </div>
          </header>
        )}

        {/* Page Content */}
        <main className="flex-1 p-4 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
