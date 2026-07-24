"use client";
import { API_URL } from "@/config";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include", // For HTTP-only cookie
      });
      const data = await res.json();
      
      if (res.ok) {
        // অত্যন্ত গুরুত্বপূর্ণ: ইউজার ইনফো লোকালস্টোরেজে সেভ করা হলো যাতে নেভবার ও রুম পেজ বুঝতে পারে
        localStorage.setItem("user", JSON.stringify(data.user || data));

        toast.success("Login successful!");
        
        // হোমপেজে না পাঠিয়ে সরাসরি All Rooms পেজে রিডাইরেক্ট করা হলো
        router.push("/rooms");
      } else {
        toast.error(data.message || "Invalid email or password");
      }
    } catch (err) {
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen text-white bg-gray-900">
      <div className="w-full max-w-md p-8 bg-gray-800 shadow-lg rounded-xl">
        <h2 className="mb-6 text-2xl font-bold text-center text-amber-500">Login to StudyNook</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:border-amber-500"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:border-amber-500"
              placeholder="Enter password"
            />
          </div>
          <button
            type="submit"
            className="w-full p-3 font-bold transition rounded bg-amber-600 hover:bg-amber-700"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-sm text-center text-gray-400">
          Don't have an account?{" "}
          <Link href="/register" className="text-amber-400 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}