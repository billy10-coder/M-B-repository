import { useState } from "react";
import axios from "axios";

export default function Farmers() {
  const [form, setForm] = useState({ name: "", location: "", milkAmount: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/farmers", form);
    alert("Farmer details submitted!");
    setForm({ name: "", location: "", milkAmount: "" });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Farmer Registration</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-80">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="border p-2" required />
        <input name="location" placeholder="Location" value={form.location} onChange={handleChange} className="border p-2" required />
        <input name="milkAmount" placeholder="Milk Amount (L)" value={form.milkAmount} onChange={handleChange} className="border p-2" required />
        <button className="bg-green-600 text-white p-2 rounded">Submit</button>
      </form>
    </div>
  );
}
