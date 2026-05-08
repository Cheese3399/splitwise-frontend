import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function AddFriend() {
  // Friend State
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  // Expense State
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [participants, setParticipants] = useState("");

  const navigate = useNavigate();

  // Add Friend Function
  const handleAddFriend = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5001/api/friends/AddFriend",
        {
          name,
        }
      );

      setMessage(res.data.message);
      setName("");

      setTimeout(() => {
        navigate("/AddFriend");
      }, 1000);

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  // Add Expense Function
  const handleAddExpense = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5001/api/expenses/AddExpense",
        {
          title,
          amount,
          paidBy,
          participants: participants.split(","),
        }
      );

      setMessage(res.data.message);

      setTitle("");
      setAmount("");
      setPaidBy("");
      setParticipants("");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Expense Error"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-[450px]">

        {/* Add Friend Section */}
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Add Friend
        </h1>

        <form onSubmit={handleAddFriend} className="mb-8">

          <input
            type="text"
            placeholder="Enter Friend Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 outline-none"
          />

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg"
          >
            Add Friend
          </button>
        </form>

        {/* Add Expense Section */}
        <h1 className="text-3xl font-bold text-center text-green-600 mb-6">
          Add Expense
        </h1>

        <form onSubmit={handleAddExpense} className="space-y-4">

          <input
            type="text"
            placeholder="Expense Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg outline-none"
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg outline-none"
          />

          <input
            type="text"
            placeholder="Paid By"
            value={paidBy}
            onChange={(e) => setPaidBy(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg outline-none"
          />

          <input
            type="text"
            placeholder="Participants"
            value={participants}
            onChange={(e) => setParticipants(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg outline-none"
          />

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg"
          >
            Add Expense
          </button>
        </form>

        {/* Message */}
        {message && (
          <p className="text-center mt-5 text-blue-600 font-semibold">
            {message}
          </p>
        )}

      </div>
    </div>
  );
}