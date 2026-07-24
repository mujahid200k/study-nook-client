"use client";
import { API_URL } from "@/config";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

export default function AllRoomsPage() {
  const router = useRouter();
  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState("");
  const [amenity, setAmenity] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ১. চেক করা ইউজার লোকালস্টোরেজে আছে কি না
    const user = localStorage.getItem("user");
    
    if (!user) {
      toast.error("Please login first to view all rooms!");
      router.push("/login");
      return;
    }

    // ২. লগইন করা থাকলে ব্যাকএন্ড থেকে রুমের ডেটা ফেচ করা
    fetch(`${API_URL}/api/rooms?search=${search}&amenity=${amenity}`)
      .then((res) => res.json())
      .then((data) => {
        setRooms(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [search, amenity, router]);

  if (loading) {
    return <div className="py-20 text-center text-white">Loading rooms...</div>;
  }

  return (
    <div className="min-h-screen p-8 text-white bg-gray-900">
      <h1 className="mb-6 text-3xl font-bold text-center text-amber-500">Available Study Rooms</h1>

      {/* Search & Filter Controls */}
      <div className="flex flex-col justify-center gap-4 mb-8 md:flex-row">
        <input
          type="text"
          placeholder="Search by room name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 text-white bg-gray-800 border border-gray-700 rounded md:w-1/3 focus:outline-none focus:border-amber-500"
        />
        <select
          value={amenity}
          onChange={(e) => setAmenity(e.target.value)}
          className="w-full p-3 text-white bg-gray-800 border border-gray-700 rounded md:w-1/4 focus:outline-none focus:border-amber-500"
        >
          <option value="">All Amenities</option>
          <option value="Whiteboard">Whiteboard</option>
          <option value="Projector">Projector</option>
          <option value="Wi-Fi">Wi-Fi</option>
          <option value="Air Conditioning">Air Conditioning</option>
        </select>
      </div>

      {/* Rooms Grid */}
      <div className="grid max-w-6xl grid-cols-1 gap-6 mx-auto md:grid-cols-3">
        {rooms.length === 0 ? (
          <p className="col-span-3 text-center text-gray-400">No rooms found.</p>
        ) : (
          rooms.map((room) => (
            <div key={room._id} className="flex flex-col overflow-hidden bg-gray-800 border border-gray-700 rounded-lg shadow-md">
              <img src={room.image} alt={room.name} className="object-cover w-full h-48" />
              <div className="flex flex-col flex-grow p-4">
                <h2 className="mb-2 text-xl font-semibold">{room.name}</h2>
                <p className="mb-4 text-sm text-gray-400">{room.description?.slice(0, 80)}...</p>
                <div className="mt-auto">
                  <p className="mb-3 font-bold text-amber-500">${room.hourlyRate} / hour</p>
                  <Link
                    href={`/rooms/${room._id}`}
                    className="block py-2 font-medium text-center text-black transition rounded bg-amber-600 hover:bg-amber-500"
                  >
                    View Details / Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}