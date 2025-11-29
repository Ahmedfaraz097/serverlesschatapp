import connectDB from "../db.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { name, email, password } = req.body;

  if (!name) return res.status(400).json({ error: "name required" });
  if (!email) return res.status(400).json({ error: "email required" });
  if (!password) return res.status(400).json({ error: "password required" });

  await connectDB();

  const exists = await User.findOne({ email });

  if (exists) return res.status(409).json({ message: "User already exists" });

  const user = await User.create({ name, email, password });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ user, token });
}
