import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/milkseller");

// ✅ Farmers schema
const Farmer = mongoose.model("Farmer", new mongoose.Schema({
  name: String,
  location: String,
  milkAmount: String,
}));

// ✅ Contact schema
const Contact = mongoose.model("Contact", new mongoose.Schema({
  name: String,
  email: String,
  message: String,
}));

// ✅ Routes
app.post("/api/farmers", async (req, res) => {
  const farmer = new Farmer(req.body);
  await farmer.save();
  res.send({ message: "Farmer saved!" });
});

app.post("/api/contact", async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.send({ message: "Message saved!" });
});

app.listen(5000, () => console.log("Server running on port 5000"));
