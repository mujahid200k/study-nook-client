"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/bookings/my-bookings", {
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
      const res = await fetch(`http://localhost:5000/api/bookings/${id}`, {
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
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6 text-center text-amber-500">My Bookings</h1>
      <div className="max-w-4xl mx-auto space-y-4">
        {bookings.length === 0 ? (
          <p className="text-center text-gray-400">No bookings found.</p>
        ) : (
          bookings.map((booking) => (
            <div key={booking._id} className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-amber-400">{booking.roomId?.name || "Study Room"}</h2>
                <p className="text-gray-300 text-sm">Date: {booking.date}</p>
                <p className="text-gray-300 text-sm">Time Slot: {booking.timeSlot}</p>
              </div>
              <button
                onClick={() => handleCancel(booking._id)}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded font-medium h-fit"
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