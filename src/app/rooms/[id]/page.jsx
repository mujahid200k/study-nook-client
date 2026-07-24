"use client";
import { API_URL } from "@/config";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function RoomDetailsPage() {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingDate, setBookingDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch(`${API_URL}/api/rooms/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setRoom(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomId: id, date: bookingDate, timeSlot }),
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Room booked successfully!");
        setIsModalOpen(false);
        router.push("/my-bookings");
      } else {
        toast.error(data.message || "Booking failed or slot already booked!");
      }
    } catch (err) {
      toast.error("Something went wrong!");
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen text-white bg-gray-900">Loading...</div>;
  if (!room) return <div className="flex items-center justify-center min-h-screen text-white bg-gray-900">Room not found</div>;

  return (
    <div className="min-h-screen p-8 text-white bg-gray-900">
      <div className="max-w-4xl p-6 mx-auto overflow-hidden bg-gray-800 border border-gray-700 shadow-lg rounded-xl">
        <img src={room.image} alt={room.name} className="object-cover w-full mb-6 rounded-lg h-80" />
        <h1 className="mb-4 text-3xl font-bold text-amber-500">{room.name}</h1>
        <p className="mb-4 text-gray-300">{room.description}</p>
        <div className="mb-6">
          <h3 className="mb-2 text-lg font-semibold">Amenities:</h3>
          <div className="flex flex-wrap gap-2">
            {room.amenities?.map((amenity, idx) => (
              <span key={idx} className="px-3 py-1 text-sm bg-gray-700 rounded-full text-amber-300">
                {amenity}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-gray-700">
          <span className="text-2xl font-bold text-amber-400">${room.hourlyRate} / hour</span>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-3 font-bold transition rounded-lg bg-amber-600 hover:bg-amber-700"
          >
            Book Now
          </button>
        </div>
      </div>

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center p-4 bg-black bg-opacity-70">
          <div className="w-full max-w-md p-6 bg-gray-800 border border-gray-700 rounded-xl">
            <h2 className="mb-4 text-xl font-bold text-amber-500">Book {room.name}</h2>
            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="block mb-1 text-sm">Select Date</label>
                <input
                  type="date"
                  required
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm">Time Slot</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 10:00 AM - 12:00 PM"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded"
                />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 font-bold rounded bg-amber-600 hover:bg-amber-700"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}