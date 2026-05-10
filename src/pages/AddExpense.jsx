import { useState } from "react";
import axios from "axios";
// import { useNavigate } from "react-router-dom";

export default function AddExpense() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [participants, setParticipants] = useState("");
  const [message, setMessage] = useState("");
  const [splits, setSplits] = useState([]);

  // const navigate = useNavigate();

  const handleAddExpense = async (e) => {
    e.preventDefault();

    if (!title || !amount || !paidBy || !participants) {
      setMessage("All fields are required");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5001/api/expenses/AddExpense",
        {
          title,
          amount: Number(amount),
          paidBy,
          participants: participants
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),
        }
      );

      setMessage(res.data.message);

      // save split result from backend
      setSplits(res.data.expense.splits);

      // reset form
      setTitle("");
      setAmount("");
      setPaidBy("");
      setParticipants("");

    } catch (error) {
      console.log(error.response?.data);
      setMessage(
        error.response?.data?.message || "Expense Error"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-[500px]">

        <h1 className="text-3xl font-bold text-center text-green-600 mb-6">
          Add Expense
        </h1>

        <form onSubmit={handleAddExpense} className="space-y-4">

          <input
            type="text"
            placeholder="Expense Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Paid By"
            value={paidBy}
            onChange={(e) => setPaidBy(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Participants (Ram,Shyam,Mohan)"
            value={participants}
            onChange={(e) => setParticipants(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg"
          >
            Add Expense
          </button>
        </form>

        {message && (
          <p className="text-center mt-4 text-blue-600 font-semibold">
            {message}
          </p>
        )}

        {/* Split Result */}
        {splits.length > 0 && (
          <div className="mt-6">
            <h2 className="text-xl font-bold text-center text-purple-600 mb-3">
              Split Result
            </h2>

            {splits.map((split, index) => (
              <div
                key={index}
                className="bg-gray-100 p-3 rounded-lg mb-2"
              >
                <p>
                  <span className="font-bold">{split.from}</span>
                  {" owes "}
                  <span className="font-bold">{split.to}</span>
                  {" ₹"}
                  <span className="text-green-600 font-bold">
                    {split.amount}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}