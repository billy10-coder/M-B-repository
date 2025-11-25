import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Farmers from "./Farmers";
import Contact from "./Contact";

export default function App() {
  return (
    <Router>
      <nav className="p-4 bg-green-600 text-white flex justify-between">
        <h1 className="text-xl font-bold">Milk Market</h1>
        <div>
          <Link to="/" className="px-3">Home</Link>
          <Link to="/farmers" className="px-3">Farmers</Link>
          <Link to="/contact" className="px-3">Contact</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/farmers" element={<Farmers />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}
