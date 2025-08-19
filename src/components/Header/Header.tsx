import { SITENAME } from "@/constants/paths";
import {
  Airplay,
  ChevronDown,
  Copy,
  List,
  LogOut,
  PercentCircle,
  User,
  Menu,
  X,
  Search,
  Settings,
} from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function Header() {
  const userEmail = "admin@sundarcrackers.com";
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    alert("Logout functionality - would redirect to login page");
  };

  const navigationItems = [
    { href: "/invoice", icon: Airplay, label: "Invoice", badge: null },
    { href: "/wholesaleproduct", icon: List, label: "Products", badge: null },
    { href: "/pricelist", icon: PercentCircle, label: "Pricing", badge: null },
    { href: "/ordercopy", icon: Copy, label: "Orders", badge: null },
  ];

  if (!mounted) return null;

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-lg shadow-gray-900/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-600 to-gray-500 rounded-xl flex items-center justify-center shadow-lg group">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent rounded-xl"></div>
                  <Image
                    src="/assets/logo.png"
                    alt={SITENAME}
                    width={180}
                    height={180}
                    className="mx-auto md:mx-0 w-[50px] h-[50px]"
                  />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-br from-indigo-400 via-purple-500 to-gray-400 rounded-xl opacity-20 blur"></div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 via-indigo-800 to-purple-800 bg-clip-text text-transparent">
                  Sundar Crackers
                </h1>
                <p className="text-xs text-gray-500 -mt-1">Dashboard Portal</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1 ml-8">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group relative flex items-center space-x-2 px-4 py-2 rounded-xl text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/80 transition-all duration-200"
                >
                  <item.icon
                    size={18}
                    className="group-hover:scale-110 transition-transform duration-200"
                  />
                  <span className="font-medium">{item.label}</span>
                  {item.badge && (
                    <span className="absolute -top-1 -right-1 bg-gradient-to-r from-gray-500 to-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg animate-pulse">
                      {item.badge}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                </a>
              ))}
            </nav>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Search Bar - Hidden on mobile */}
            {/* <div className="hidden md:flex items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-64 pl-10 pr-4 py-2 bg-gray-50/80 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm placeholder-gray-400"
                />
              </div>
            </div> */}

            {/* Notifications */}
            {/* <button className="relative p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200 group">
              <Bell
                size={20}
                className="group-hover:scale-110 transition-transform duration-200"
              />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button> */}

            {/* Settings */}
            {/* <button className="hidden sm:flex p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200 group">
              <Settings
                size={20}
                className="group-hover:rotate-90 transition-transform duration-300"
              />
            </button> */}

            {/* User Profile Dropdown */}
            <div className="relative">
              <button
                className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-50/80 transition-all duration-200 group"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <div className="relative">
                  <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 via-purple-600 to-gray-500 rounded-xl flex items-center justify-center text-white shadow-lg">
                    <User size={18} />
                  </div>
                  <div className="absolute -inset-0.5 bg-gradient-to-br from-indigo-400 via-purple-500 to-gray-400 rounded-xl opacity-0 group-hover:opacity-30 blur transition-opacity duration-200"></div>
                </div>

                <div className="hidden sm:block text-left">
                  <p className="text-sm font-semibold text-gray-900">
                    Admin User
                  </p>
                  <p className="text-xs text-gray-500 truncate max-w-32">
                    {userEmail}
                  </p>
                </div>

                <ChevronDown
                  size={16}
                  className={`text-gray-500 transition-all duration-200 ${
                    showDropdown ? "rotate-180" : ""
                  } group-hover:text-indigo-600`}
                />
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 py-2 z-50 animate-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-600 to-gray-500 rounded-xl flex items-center justify-center text-white">
                        <User size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          Admin User
                        </p>
                        <p className="text-sm text-gray-500">{userEmail}</p>
                      </div>
                    </div>
                  </div>

                  <div className="py-1">
                    <button className="w-full flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-indigo-50/80 hover:text-indigo-600 transition-all duration-200 group">
                      <User
                        size={16}
                        className="mr-3 group-hover:scale-110 transition-transform duration-200"
                      />
                      Profile Settings
                    </button>

                    <button className="w-full flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-indigo-50/80 hover:text-indigo-600 transition-all duration-200 group">
                      <Settings
                        size={16}
                        className="mr-3 group-hover:rotate-90 transition-transform duration-300"
                      />
                      Account Settings
                    </button>
                  </div>

                  <div className="border-t border-gray-100 pt-1">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center px-4 py-3 text-sm text-red-600 hover:bg-red-50/80 hover:text-red-700 transition-all duration-200 group"
                    >
                      <LogOut
                        size={16}
                        className="mr-3 group-hover:scale-110 transition-transform duration-200"
                      />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              {showMobileMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="lg:hidden border-t border-gray-200/50 bg-white/95 backdrop-blur-xl">
            <nav className="py-4 space-y-1">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between px-4 py-3 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/80 transition-all duration-200 group"
                >
                  <div className="flex items-center space-x-3">
                    <item.icon
                      size={18}
                      className="group-hover:scale-110 transition-transform duration-200"
                    />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="bg-gradient-to-r from-gray-500 to-red-500 text-white text-xs rounded-full px-2 py-1 font-bold">
                      {item.badge}
                    </span>
                  )}
                </a>
              ))}

              {/* Mobile Search */}
              <div className="px-4 pt-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full pl-10 pr-4 py-3 bg-gray-50/80 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm placeholder-gray-400"
                  />
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
