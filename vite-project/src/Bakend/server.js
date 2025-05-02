import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

const DB_URI = "mongodb://localhost:27017/githubProfiles";
mongoose.connect(DB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
console.log("✅ MongoDB connected");

// 🧑 User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});
const User = mongoose.model("User", userSchema);

// 🗃️ Saved Profile Schema (user-specific)
const profileSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  login: String,
  avatar_url: String,
  html_url: String,
  userEmail: String, // used to associate with specific user
});
const Profile = mongoose.model("Profile", profileSchema);

// 🔐 Middleware to verify JWT
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

// ✅ Register
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser) return res.status(400).json({ error: "Email already exists" });

  const hashed = await bcrypt.hash(password, 10);
  const newUser = new User({ name, email, password: hashed });
  await newUser.save();
  res.status(201).json({ message: "User registered successfully" });
});

// ✅ Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET || "secret", {
    expiresIn: "1h",
  });

  res.json({ token });
});

// ✅ Save Profile (protected)
app.post("/save-profile", authMiddleware, async (req, res) => {
  const { id, login, avatar_url, html_url } = req.body;
  const email = req.user.email;

  const exists = await Profile.findOne({ id, userEmail: email });
  if (exists) return res.status(400).json({ error: "Profile already saved" });

  const newProfile = new Profile({ id, login, avatar_url, html_url, userEmail: email });
  await newProfile.save();
  res.status(201).json({ message: "Profile saved" });
});

// ✅ Get saved profiles (protected)
app.get("/saved-profiles", authMiddleware, async (req, res) => {
  const email = req.user.email;
  const profiles = await Profile.find({ userEmail: email });
  res.json(profiles);
});

// ✅ Delete Profile (protected)
app.delete("/delete-profile/:id", authMiddleware, async (req, res) => {
  const email = req.user.email;
  const id = req.params.id;
  await Profile.findOneAndDelete({ id, userEmail: email });
  res.json({ message: "Profile deleted" });
});

// 🚀 Start
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));


// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import dotenv from "dotenv";

// dotenv.config();
// const app = express();

// app.use(express.json());
// app.use(cors());

// const DB_URI = "mongodb://localhost:27017/githubProfiles";
// mongoose
//   .connect(DB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log("✅ Connected to MongoDB"))
//   .catch((error) => console.error("❌ MongoDB connection error:", error));

// // User Schema
// const userSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//     password: { type: String, required: true },
//   },
//   { collection: "details" }
// );

// const User = mongoose.model("User", userSchema);

// // 📌 GitHub Profile Schema
// const profileSchema = new mongoose.Schema(
//   {
//     id: { type: Number, required: true, unique: true },
//     login: { type: String, required: true },
//     avatar_url: { type: String, required: true },
//     html_url: { type: String, required: true },
//   },
//   { collection: "savedProfiles" }
// );

// const Profile = mongoose.model("Profile", profileSchema);

// // ➕ User Registration API
// app.post("/register", async (req, res) => {
//   try {
//     const { name, email, password } = req.body;
//     if (!name || !email || !password) {
//       return res.status(400).json({ error: "All fields are required." });
//     }

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ error: "Email already registered." });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);
//     const newUser = new User({ name, email, password: hashedPassword });
//     await newUser.save();

//     res.status(201).json({ message: "User registered successfully!" });
//   } catch (error) {
//     console.error("❌ Registration Error:", error);
//     res.status(500).json({ error: "Registration failed." });
//   }
// });

// // ➕ User Login API
// app.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) {
//       return res.status(400).json({ error: "Email and password are required." });
//     }

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(401).json({ error: "Invalid email or password." });
//     }

//     const isPasswordValid = await bcrypt.compare(password, user.password);
//     if (!isPasswordValid) {
//       return res.status(401).json({ error: "Invalid email or password." });
//     }

//     const token = jwt.sign(
//       { userId: user._id, email: user.email },
//       process.env.JWT_SECRET || "secret",
//       { expiresIn: "1h" }
//     );

//     res.json({ token });
//   } catch (error) {
//     console.error("❌ Login Error:", error);
//     res.status(500).json({ error: "Login failed." });
//   }
// });

// // ➕ Save GitHub Profile API
// app.post("/save-profile", async (req, res) => {
//   try {
//     const { id, login, avatar_url, html_url } = req.body;

//     // Check if the profile already exists
//     const existingProfile = await Profile.findOne({ id });
//     if (existingProfile) {
//       return res.status(400).json({ message: "Profile already saved." });
//     }

//     const newProfile = new Profile({ id, login, avatar_url, html_url });
//     await newProfile.save();

//     res.status(201).json({ message: "Profile saved successfully!" });
//   } catch (error) {
//     console.error("❌ Save Profile Error:", error);
//     res.status(500).json({ error: "Failed to save profile." });
//   }
// });

// // ❌ Delete GitHub Profile API
// app.delete("/delete-profile/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const deletedProfile = await Profile.findOneAndDelete({ id });

//     if (!deletedProfile) {
//       return res.status(404).json({ error: "Profile not found." });
//     }

//     res.status(200).json({ message: "Profile deleted successfully!" });
//   } catch (error) {
//     console.error("❌ Delete Profile Error:", error);
//     res.status(500).json({ error: "Failed to delete profile." });
//   }
// });

// // 📌 Fetch Saved Profiles API
// app.get("/saved-profiles", async (req, res) => {
//   try {
//     const profiles = await Profile.find({});
//     res.status(200).json(profiles);
//   } catch (error) {
//     console.error("❌ Fetch Saved Profiles Error:", error);
//     res.status(500).json({ error: "Failed to fetch saved profiles." });
//   }
// });

// // Start the Express server on port 5000
// const PORT = 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));







//----------------------------------------------------------------------------------
