import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-zinc-900 text-white flex flex-col justify-center items-center px-4">

      <div className="mb-6">
        <svg
          className="w-64 h-64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 10h.01M15 10h.01M8 15c1.5 1 6 1 8 0" />
          <circle cx="12" cy="12" r="10" />
        </svg>
      </div>


      <h1 className="text-4xl font-bold mb-2">404 - Page Not Found</h1>
      <p className="text-zinc-400 mb-6 text-center max-w-md">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        to="/"
        className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
      >
        <ArrowLeft className="mr-2" size={18} />
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;