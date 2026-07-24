"use client";
import { API_URL } from "@/config";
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
      const res = await fetch(`${API_URL}/api/rooms`, {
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
    <div className="flex items-center justify-center min-h-screen p-8 text-white bg-gray-900">
      <div className="w-full max-w-xl p-8 bg-gray-800 border border-gray-700 shadow-lg rounded-xl">
        <h2 className="mb-6 text-2xl font-bold text-center text-amber-500">Add a New Study Room</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm">Room Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm">Description</label>
            <textarea
              required
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded"
            ></textarea>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-sm">Hourly Rate ($)</label>
              <input
                type="number"
                required
                value={formData.hourlyRate}
                onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm">Image URL</label>
              <input
                type="text"
                required
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded"
              />
            </div>
          </div>
          <div>
            <label className="block mb-1 text-sm">Amenities (Comma separated)</label>
            <input
              type="text"
              placeholder="Wi-Fi, Whiteboard, Projector"
              value={formData.amenities}
              onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded"
            />
          </div>
          <button
            type="submit"
            className="w-full p-3 font-bold transition rounded bg-amber-600 hover:bg-amber-700"
          >
            Add Room
          </button>
        </form>
      </div>
    </div>
  );
}