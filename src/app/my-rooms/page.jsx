"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Link from "next/link";

export default function MyRoomsPage() {
  const [rooms, setRooms] = useState([]);

  const fetchMyRooms = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/rooms/my-rooms", {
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
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6 text-center text-amber-500">Manage Your Rooms</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {rooms.length === 0 ? (
          <p className="col-span-3 text-center text-gray-400">You haven't added any rooms yet.</p>
        ) : (
          rooms.map((room) => (
            <div key={room._id} className="bg-gray-800 rounded-lg overflow-hidden shadow border border-gray-700 p-4">
              <img src={room.image} alt={room.name} className="h-40 w-full object-cover rounded mb-4" />
              <h2 className="text-xl font-bold mb-2">{room.name}</h2>
              <p className="text-amber-400 font-semibold mb-4">${room.hourlyRate} / hour</p>
              <div className="flex justify-between gap-2">
                <Link
                  href={`/rooms/${room._id}`}
                  className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded text-sm text-center flex-1"
                >
                  View
                </Link>
                <button
                  onClick={() => handleDelete(room._id)}
                  className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded text-sm flex-1"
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