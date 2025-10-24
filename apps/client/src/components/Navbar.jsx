"use client";

import Link from "next/link";
import { useAuthStore } from "@/store/auth";
import { useCartStore } from "@/store/cart";
import { ShoppingCart, User, LogOut, Shield, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { user, isAuthenticated, logout, initializeAuth } = useAuthStore();
  const { getItemCount, toggleCart } = useCartStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    initializeAuth();
  }, [initializeAuth]);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Show loading state during hydration
  if (!mounted) {
    return (
      <nav className="bg-white shadow-lg border-b border-emerald-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-emerald-600">
                  EcomStore
                </h1>
              </Link>
            </div>
            <div className="flex items-center space-x-3">
              <div className="animate-pulse bg-gray-200 h-8 w-16 rounded-lg"></div>
              <div className="animate-pulse bg-gray-200 h-8 w-20 rounded-lg"></div>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-white shadow-lg border-b border-emerald-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 group">
              <h1 className="text-2xl font-bold text-emerald-600 group-hover:text-emerald-700 transition-colors duration-200">
                EcomStore
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              href="/"
              className="text-gray-700 hover:text-emerald-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-emerald-50"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-gray-700 hover:text-emerald-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-emerald-50"
            >
              Products
            </Link>
            {isAuthenticated && (
              <Link
                href="/orders"
                className="text-gray-700 hover:text-emerald-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-emerald-50"
              >
                My Orders
              </Link>
            )}
            {user?.role === "admin" && (
              <Link
                href="/admin"
                className="text-gray-700 hover:text-emerald-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-emerald-50 flex items-center"
              >
                <Shield className="h-4 w-4 mr-1" />
                Admin
              </Link>
            )}
          </div>

          {/* Right side - Cart, User, Mobile Menu */}
          <div className="flex items-center space-x-3">
            {/* Shopping Cart */}
            <button
              onClick={toggleCart}
              className="relative p-2 text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200"
            >
              <ShoppingCart className="h-6 w-6" />
              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold shadow-lg">
                  {getItemCount()}
                </span>
              )}
            </button>

            {/* Desktop User Menu */}
            <div className="hidden md:flex items-center space-x-3">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center space-x-2 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-200">
                    <div className="h-8 w-8 bg-emerald-600 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {user?.name}
                      </p>
                      <p className="text-xs text-emerald-600 capitalize">
                        {user?.role}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-gray-600 hover:text-red-600 px-3 py-2 rounded-lg hover:bg-red-50 transition-all duration-200"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="text-sm font-medium">Logout</span>
                  </button>
                </>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link
                    href="/login"
                    className="text-gray-700 hover:text-emerald-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-emerald-50"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200"
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-emerald-100 shadow-lg rounded-b-lg">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200"
              >
                Home
              </Link>
              <Link
                href="/products"
                onClick={closeMobileMenu}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200"
              >
                Products
              </Link>
              {isAuthenticated && (
                <Link
                  href="/orders"
                  onClick={closeMobileMenu}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200"
                >
                  My Orders
                </Link>
              )}
              {user?.role === "admin" && (
                <Link
                  href="/admin"
                  onClick={closeMobileMenu}
                  className="flex items-center px-3 py-2 text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Admin
                </Link>
              )}

              {/* Mobile User Section */}
              <div className="border-t border-emerald-100 pt-4">
                {isAuthenticated ? (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 px-3 py-2 bg-emerald-50 rounded-lg border border-emerald-200">
                      <div className="h-10 w-10 bg-emerald-600 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          {user?.name}
                        </p>
                        <p className="text-sm text-emerald-600 capitalize">
                          {user?.role}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link
                      href="/login"
                      onClick={closeMobileMenu}
                      className="block w-full text-center px-3 py-2 text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200"
                    >
                      Login
                    </Link>
                    <Link
                      href="/register"
                      onClick={closeMobileMenu}
                      className="block w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-lg text-base font-semibold transition-all duration-200"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
