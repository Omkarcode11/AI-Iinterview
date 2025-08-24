"use client"
import { UserButton } from "@clerk/nextjs";
import { Brain, Menu, X } from "lucide-react";
import React, { useState } from "react";
import { usePathname } from "next/navigation";

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname()

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isActive = (path: string) => {
    return path === pathname
  }

  const getNavLinkClasses = (path: string) => {
    const baseClasses = "font-medium transition-all duration-200"
    if (isActive(path)) {
      return `${baseClasses} text-blue-600 bg-blue-50 px-3 py-2 rounded-lg`
    }
    return `${baseClasses} text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg`
  }

  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 shadow-sm relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side - Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-md">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Interview Pro
            </h1>
          </div>

          {/* Center - Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <a 
              href="/dashboard" 
              className={getNavLinkClasses("/dashboard")}
            >
              Dashboard
            </a>
            <a 
              href="/dashboard/questions" 
              className={getNavLinkClasses("/dashboard/questions")}
            >
              Questions
            </a>
            <a 
              href="/dashboard/upgrade" 
              className={getNavLinkClasses("/dashboard/upgrade")}
            >
              Upgrade
            </a>
            <a 
              href="/dashboard/how-it-works" 
              className={getNavLinkClasses("/dashboard/how-it-works")}
            >
              How it works?
            </a>
          </nav>

          {/* Right side - User Menu and Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            {/* Desktop User Button */}
            <div className="hidden sm:block">
              <UserButton 
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    userButtonAvatarBox: "w-10 h-10",
                    userButtonPopoverCard: "w-80",
                    userButtonPopoverActionButton: "hover:bg-gray-100 transition-colors duration-200",
                    userButtonPopoverActionButtonText: "text-gray-700",
                    userButtonPopoverFooter: "border-t border-gray-200 pt-4"
                  }
                }}
              />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors duration-200"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-sm border-t border-gray-200/50 shadow-lg">
              {/* Mobile Navigation Links */}
              <a 
                href="/dashboard" 
                onClick={closeMobileMenu}
                className={isActive("/dashboard") 
                  ? "block px-3 py-2 text-base font-medium text-blue-600 bg-blue-50 rounded-md transition-colors duration-200" 
                  : "block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                }
              >
                Dashboard
              </a>
              <a 
                href="/dashboard/questions" 
                onClick={closeMobileMenu}
                className={isActive("/dashboard/questions") 
                  ? "block px-3 py-2 text-base font-medium text-blue-600 bg-blue-50 rounded-md transition-colors duration-200" 
                  : "block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                }
              >
                Questions
              </a>
              <a 
                href="/dashboard/upgrade" 
                onClick={closeMobileMenu}
                className={isActive("/dashboard/upgrade") 
                  ? "block px-3 py-2 text-base font-medium text-blue-600 bg-blue-50 rounded-md transition-colors duration-200" 
                  : "block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                }
              >
                Upgrade
              </a>
              <a 
                href="/dashboard/how-it-works" 
                onClick={closeMobileMenu}
                className={isActive("/dashboard/how-it-works") 
                  ? "block px-3 py-2 text-base font-medium text-blue-600 bg-blue-50 rounded-md transition-colors duration-200" 
                  : "block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                }
              >
                How it works?
              </a>
              
              {/* Mobile User Button */}
              <div className="pt-4 pb-3 border-t border-gray-200">
                <div className="px-3">
                  <UserButton 
                    afterSignOutUrl="/"
                    appearance={{
                      elements: {
                        userButtonAvatarBox: "w-10 h-10",
                        userButtonPopoverCard: "w-full max-w-sm",
                        userButtonPopoverActionButton: "hover:bg-gray-100 transition-colors duration-200",
                        userButtonPopoverActionButtonText: "text-gray-700",
                        userButtonPopoverFooter: "border-t border-gray-200 pt-4"
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
