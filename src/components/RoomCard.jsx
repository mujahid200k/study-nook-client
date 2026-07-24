import Link from "next/link";

export default function RoomCard({ room }) {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-md border border-gray-700 flex flex-col">
      <img src={room.image} alt={room.name} className="h-48 w-full object-cover" />
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-xl font-semibold mb-2">{room.name}</h2>
        <p className="text-gray-400 text-sm mb-2">{room.description?.slice(0, 80)}...</p>
        <div className="mt-auto">
          <p className="text-amber-400 font-bold mb-3">${room.hourlyRate} / hour</p>
          <Link
            href={`/rooms/${room._id}`}
            className="block text-center bg-amber-600 hover:bg-amber-700 transition py-2 rounded font-medium"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}