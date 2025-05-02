import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/register", form);
      setMessage("✅ Registered!");
      setTimeout(() => navigate("/login"), 2000);
    } catch {
      setMessage("❌ Error registering!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form className="bg-white p-6 rounded shadow-md w-80" onSubmit={handleRegister}>
        <h2 className="text-2xl font-bold text-center mb-4">Register</h2>
        {message && <p className="text-center text-sm">{message}</p>}
        <input className="w-full p-2 mb-4 border rounded" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="w-full p-2 mb-4 border rounded" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="w-full p-2 mb-4 border rounded" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">Register</button>
      </form>
    </div>
  );
};

export default Register;
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Register = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const navigate = useNavigate();

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     setError(""); // Clear previous errors
//     setSuccess(""); // Clear previous success message

//     try {
//       const response = await axios.post("http://localhost:5000/register", {
//         name,
//         email,
//         password,
//       });
//       setSuccess(response.data.message); // Show success message
//       // Redirect to the login page after 2 seconds
//       setTimeout(() => navigate("/login"), 2000);
//     } catch (error) {
//       setError(error.response?.data?.error || "Registration failed.");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
//       <div className="bg-white p-6 rounded-lg shadow-md w-80">
//         <h2 className="text-2xl font-bold mb-4 text-center">Create Account</h2>
//         {error && <p className="text-red-500 text-center">{error}</p>}
//         {success && <p className="text-green-500 text-center">{success}</p>}
//         <form onSubmit={handleRegister}>
//           <input
//             type="text"
//             placeholder="Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full p-2 border rounded-md mb-4"
//             required
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full p-2 border rounded-md mb-4"
//             required
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full p-2 border rounded-md mb-4"
//             required
//           />
//           <button
//             type="submit"
//             className="w-full bg-green-500 text-white p-2 rounded-md hover:bg-green-600"
//           >
//             Create Account
//           </button>
//         </form>
//         <p className="mt-4 text-center">
//           Already have an account?{" "}
//           <a href="/login" className="text-blue-500">
//             Login
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Register;
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Register = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const navigate = useNavigate();

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     setError(""); // Clear previous errors
//     setSuccess(""); // Clear previous success message

//     try {
//       const response = await axios.post("http://localhost:5000/register", {
//         name,
//         email,
//         password,
//       });
//       setSuccess(response.data.message); // Show success message
//       // Redirect to the login page after 2 seconds
//       setTimeout(() => navigate("/login"), 2000);
//     } catch (error) {
//       setError(error.response?.data?.error || "Registration failed.");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
//       <div className="bg-white p-6 rounded-lg shadow-md w-80">
//         <h2 className="text-2xl font-bold mb-4 text-center">Create Account</h2>
//         {error && <p className="text-red-500 text-center">{error}</p>}
//         {success && <p className="text-green-500 text-center">{success}</p>}
//         <form onSubmit={handleRegister}>
//           <input
//             type="text"
//             placeholder="Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full p-2 border rounded-md mb-4"
//             required
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full p-2 border rounded-md mb-4"
//             required
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full p-2 border rounded-md mb-4"
//             required
//           />
//           <button
//             type="submit"
//             className="w-full bg-green-500 text-white p-2 rounded-md hover:bg-green-600"
//           >
//             Create Account
//           </button>
//         </form>
//         <p className="mt-4 text-center">
//           Already have an account?{" "}
//           <a href="/login" className="text-blue-500">
//             Login
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Register;