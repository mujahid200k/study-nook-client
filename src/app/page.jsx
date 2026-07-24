import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6 bg-gray-900 text-white">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-amber-500">Welcome to StudyNook</h1>
      <p className="text-gray-300 max-w-xl mb-8 text-lg">
        Discover quiet, fully-equipped study rooms designed for focused learning and collaboration. Book your space today!
      </p>
      <Link
        href="/rooms"
        className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition"
      >
        Explore Rooms
      </Link>
    </div>
  );
}