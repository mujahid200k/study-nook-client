import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center text-center p-4">
      <h1 className="text-6xl font-bold text-amber-500 mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-gray-400 mb-6">The page you are looking for does not exist.</p>
      <Link
        href="/"
        className="bg-amber-600 hover:bg-amber-700 px-6 py-3 rounded-lg font-bold transition"
      >
        Go Back Home
      </Link>
    </div>
  );
}