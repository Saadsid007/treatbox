"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import { useAuth } from "@/context/AuthContext";
import LoginModal from "./LoginModal";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signInWithGoogle, logout } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef(null);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  // Handle scroll effect
  useEffect(() => {
    if (!isHomePage) {
      setIsScrolled(true); // Make navbar solid on non-home pages
      return;
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]); // Effect ko re-run karein jab page change ho

  // Close user menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [userMenuRef]);

  // Close mobile menu on route change
  useEffect(() => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  }, [pathname]);

  const isTransparent = isHomePage && !isScrolled && !isMenuOpen;
  const navLinkClasses = `relative group py-2 transition-colors duration-300 hover:text-green-600`;
  const mobileNavLinkClasses = `py-4 text-2xl text-center font-semibold text-gray-700 hover:bg-green-50 rounded-lg transition-colors`;
  const navLinkUnderline = `absolute bottom-1 left-0 w-full h-0.5 bg-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left`;

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isTransparent ? "bg-transparent" : "bg-white shadow-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image priority src="/Logo.png" alt="Logo" className="h-16 md:h-20 w-auto transition-all duration-300" width={100} height={100}/>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className={`hidden md:flex items-center space-x-8 font-medium transition-colors ${isTransparent ? 'text-white' : 'text-black'}`}>
            <Link href="/" className={navLinkClasses}>
              Home
              <span className={navLinkUnderline}></span>
            </Link>
            <Link href="/menu" className={navLinkClasses}>
              Menu
              <span className={navLinkUnderline}></span>
            </Link>
            <Link href="/about" className={navLinkClasses}>
              About
              <span className={navLinkUnderline}></span>
            </Link>
            <Link href="/contact" className={navLinkClasses}>
              Contact
              <span className={navLinkUnderline}></span>
            </Link>
          </div>

          {/* Desktop Auth Button / User Info */}
          <div className="hidden md:flex items-center relative">
            {user ? (
              <div ref={userMenuRef}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className={`flex items-center space-x-2 cursor-pointer transition-colors ${isTransparent ? 'text-white' : 'text-black'}`}
                >
                  <span>Hello, {user.displayName?.split(' ')[0] || 'User'}</span>
                  <svg className={`w-4 h-4 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 text-black ring-1 ring-black ring-opacity-5">
                    <button
                      onClick={async () => {
                        await logout();
                        setShowUserMenu(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition cursor-pointer"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-md transition-colors ${isTransparent ? 'text-white hover:bg-white/10' : 'text-black hover:bg-gray-100'}`}
              aria-label="Open menu"
            >
              <FiMenu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-50 transform transition-transform duration-300 ease-in-out md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
        <div className="absolute top-0 right-0 h-full w-full max-w-xs bg-white shadow-2xl p-6">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-xl font-bold text-gray-800"></h2>
            <button onClick={() => setIsMenuOpen(false)} className="p-2 -mr-2 rounded-md text-gray-600 hover:bg-gray-100">
              <FiX size={24} />
            </button>
          </div>
          <div className="flex flex-col space-y-2">
            <Link href="/" className={mobileNavLinkClasses}>Home</Link>
            <Link href="/menu" className={mobileNavLinkClasses}>Menu</Link>
            <Link href="/about" className={mobileNavLinkClasses}>About</Link>
            <Link href="/contact" className={mobileNavLinkClasses}>Contact</Link>
            <div className="border-t border-gray-200 pt-4 mt-4">
              {user ? (
                <div className="text-center">
                  <p className="font-semibold text-gray-700 mb-3">Hello, {user.displayName?.split(' ')[0] || 'User'}</p>
                  <button
                    onClick={async () => { await logout(); setIsMenuOpen(false); }}
                    className="w-full bg-red-500 text-white px-4 py-3 rounded-lg hover:bg-red-600 transition"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { setShowLoginModal(true); setIsMenuOpen(false); }}
                  className="w-full bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {showLoginModal && (
        <LoginModal
          show={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onGoogleSignIn={async () => {
            await signInWithGoogle();
            setShowLoginModal(false);
          }}
        />
      )}
    </>
  );
}
