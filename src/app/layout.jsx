"use client";

import { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function RootLayout({ children }) {
  const [user, setUser] = useState(null);
  const pathname = usePathname();

  // ইউজার স্ট্যাটাস চেক করার ফাংশন
  const checkUser = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    checkUser();
    // পেজ পরিবর্তন বা উইন্ডো ফোকাস হলে স্টেট আপডেট করার জন্য
    window.addEventListener("storage", checkUser);
    return () => window.removeEventListener("storage", checkUser);
  }, [pathname]);

  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen font-sans text-white bg-gray-900">
        <Toaster position="top-center" />
        
        {/* Navbar */}
        <nav className="flex items-center justify-between px-6 py-4 bg-gray-800 border-b border-gray-700">
          <Link href="/" className="text-xl font-bold text-amber-500">StudyNook</Link>
          
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-amber-400">Home</Link>
            <Link href="/rooms" className="hover:text-amber-400">Rooms</Link>

            {/* ইউজার লগইন করা থাকলে অতিরিক্ত প্রাইভেট লিংকগুলো শো করবে */}
            {user && (
              <>
                <Link href="/add-room" className="hover:text-amber-400">Add Room</Link>
                <Link href="/my-rooms" className="hover:text-amber-400">My Listings</Link>
                <Link href="/my-bookings" className="hover:text-amber-400">My Bookings</Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-4">
            {!user ? (
              <div className="flex items-center gap-3">
                <Link href="/login" className="px-4 py-2 font-bold text-black rounded bg-amber-600 hover:bg-amber-700">Login</Link>
                <Link href="/register" className="px-4 py-2 font-bold border rounded border-amber-600 hover:bg-amber-600 hover:text-black">Register</Link>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 text-sm font-semibold text-black rounded-full bg-amber-500">
                  {user?.name || "User"}
                </span>
                <button 
                  onClick={() => {
                    localStorage.removeItem("user");
                    setUser(null);
                    window.location.href = "/login";
                  }} 
                  className="px-3 py-1 text-sm font-bold text-red-400 transition border border-red-500 rounded hover:bg-red-500 hover:text-white"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="px-6 py-10 mt-auto text-gray-400 bg-gray-800 border-t border-gray-700">
          <div className="grid max-w-6xl grid-cols-1 gap-8 mx-auto md:grid-cols-3">
            <div>
              <h3 className="mb-4 font-semibold text-white">Useful Links</h3>
              <ul className="space-y-2">
                <li><Link href="/" className="hover:text-amber-400">Home</Link></li>
                <li><Link href="/rooms" className="hover:text-amber-400">Rooms</Link></li>
                <li><Link href="/about" className="hover:text-amber-400">About</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-white">Contact Information</h3>
              <p className="mb-2">Email: support@studynook.com</p>
              <p>Phone: +880 1234 567890</p>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-white">Follow Us</h3>
              <div className="flex mb-4 space-x-4 text-xl">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">Facebook</a>
                <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="font-bold hover:text-amber-400">𝕏</a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">LinkedIn</a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">Instagram</a>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-8 text-sm text-center border-t border-gray-700">
            <p>&copy; {new Date().getFullYear()} StudyNook. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}