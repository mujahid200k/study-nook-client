import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-xl font-bold text-amber-500">StudyNook</Link>
      <div className="flex gap-4 items-center">
        <Link href="/rooms" className="hover:text-amber-400 transition">All Rooms</Link>
        <Link href="/add-room" className="hover:text-amber-400 transition">Add Room</Link>
        <Link href="/my-rooms" className="hover:text-amber-400 transition">My Rooms</Link>
        <Link href="/my-bookings" className="hover:text-amber-400 transition">My Bookings</Link>
        <Link href="/login" className="bg-amber-600 px-4 py-2 rounded font-bold hover:bg-amber-700 transition">Login</Link>
      </div>
    </nav>
  );
}