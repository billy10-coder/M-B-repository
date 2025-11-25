import { useState } from "react";
import axios from "axios";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/contact", form);
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-80">
        <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} className="border p-2" required />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="border p-2" required />
        <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange} className="border p-2" required />
        <button className="bg-green-600 text-white p-2 rounded">Send</button>
      </form>
    </div>
  );
}
