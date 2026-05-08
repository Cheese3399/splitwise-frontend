import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center w-[400px]">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Welcome to Splitwise App
        </h1>

        <p className="text-gray-600 mb-8">
          Manage and split expenses easily with friends.
        </p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}