"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function AddRoomPage() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    hourlyRate: "",
    image: "",
    amenities: "",
  });
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const amenitiesArray = formData.amenities.split(",").map((item) => item.trim());

    try {
      const res = await fetch("http://localhost:5000/api/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, amenities: amenitiesArray }),
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Room added successfully!");
        router.push("/rooms");
      } else {
        toast.error(data.message || "Failed to add room");
      }
    } catch (err) {
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-xl border border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-center text-amber-500">Add a New Study Room</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Room Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-3 rounded bg-gray-700 border border-gray-600"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Description</label>
            <textarea
              required
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full p-3 rounded bg-gray-700 border border-gray-600"
            ></textarea>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Hourly Rate ($)</label>
              <input
                type="number"
                required
                value={formData.hourlyRate}
                onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                className="w-full p-3 rounded bg-gray-700 border border-gray-600"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Image URL</label>
              <input
                type="text"
                required
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full p-3 rounded bg-gray-700 border border-gray-600"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1">Amenities (Comma separated)</label>
            <input
              type="text"
              placeholder="Wi-Fi, Whiteboard, Projector"
              value={formData.amenities}
              onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
              className="w-full p-3 rounded bg-gray-700 border border-gray-600"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-amber-600 hover:bg-amber-700 transition p-3 rounded font-bold"
          >
            Add Room
          </button>
        </form>
      </div>
    </div>
  );
}