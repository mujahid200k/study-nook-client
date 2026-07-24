"use client";
import { API_URL } from "@/config";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${API_URL}/api/rooms`, {
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) setBookings(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/bookings/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        toast.success("Booking cancelled");
        setBookings(bookings.filter((b) => b._id !== id));
      } else {
        toast.error("Failed to cancel booking");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen p-8 text-white bg-gray-900">
      <h1 className="mb-6 text-3xl font-bold text-center text-amber-500">My Bookings</h1>
      <div className="max-w-4xl mx-auto space-y-4">
        {bookings.length === 0 ? (
          <p className="text-center text-gray-400">No bookings found.</p>
        ) : (
          bookings.map((booking) => (
            <div key={booking._id} className="flex items-center justify-between p-6 bg-gray-800 border border-gray-700 rounded-xl">
              <div>
                <h2 className="text-xl font-bold text-amber-400">{booking.roomId?.name || "Study Room"}</h2>
                <p className="text-sm text-gray-300">Date: {booking.date}</p>
                <p className="text-sm text-gray-300">Time Slot: {booking.timeSlot}</p>
              </div>
              <button
                onClick={() => handleCancel(booking._id)}
                className="px-4 py-2 font-medium bg-red-600 rounded hover:bg-red-700 h-fit"
              >
                Cancel
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}