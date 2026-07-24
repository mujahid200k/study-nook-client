"use client";
import { API_URL } from "@/config";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Link from "next/link";

export default function MyRoomsPage() {
  const [rooms, setRooms] = useState([]);

  const fetchMyRooms = async () => {
    try {
     const res = await fetch(`${API_URL}/api/rooms/user`, {
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) setRooms(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMyRooms();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this room?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/rooms/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        toast.success("Room deleted successfully");
        setRooms(rooms.filter((room) => room._id !== id));
      } else {
        toast.error("Failed to delete room");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen p-8 text-white bg-gray-900">
      <h1 className="mb-6 text-3xl font-bold text-center text-amber-500">Manage Your Rooms</h1>
      <div className="grid max-w-6xl grid-cols-1 gap-6 mx-auto md:grid-cols-3">
        {rooms.length === 0 ? (
          <p className="col-span-3 text-center text-gray-400">You haven't added any rooms yet.</p>
        ) : (
          rooms.map((room) => (
            <div key={room._id} className="p-4 overflow-hidden bg-gray-800 border border-gray-700 rounded-lg shadow">
              <img src={room.image} alt={room.name} className="object-cover w-full h-40 mb-4 rounded" />
              <h2 className="mb-2 text-xl font-bold">{room.name}</h2>
              <p className="mb-4 font-semibold text-amber-400">${room.hourlyRate} / hour</p>
              <div className="flex justify-between gap-2">
                <Link
                  href={`/rooms/${room._id}`}
                  className="flex-1 px-3 py-2 text-sm text-center bg-blue-600 rounded hover:bg-blue-700"
                >
                  View
                </Link>
                <button
                  onClick={() => handleDelete(room._id)}
                  className="flex-1 px-3 py-2 text-sm bg-red-600 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}