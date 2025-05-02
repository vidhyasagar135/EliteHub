import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        window.dispatchEvent(new Event("authChange")); // Notify Navbar

        setMessage("✅ Successfully logged in!");
        setTimeout(() => {
          navigate("/home");
        }, 2000);
      } else {
        setMessage("❌ Invalid email or password.");
      }
    } catch (error) {
      setMessage("❌ Invalid email or password.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-80">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        {message && (
          <p className={`text-center ${message.includes("✅") ? "text-green-500" : "text-red-500"}`}>
            {message}
          </p>
        )}

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded-md mb-4"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded-md mb-4"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-center">
          Don't have an account?{" "}
          <a href="/register" className="text-blue-500">
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState(""); // Success or error message
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setMessage(""); // Reset message

//     try {
//       const response = await axios.post("http://localhost:5000/login", { email, password });

//       if (response.data.token) {
//         localStorage.setItem("token", response.data.token);
//         setMessage("✅ Successfully logged in!");

//         // Redirect to home after 2 seconds
//         setTimeout(() => {
//           navigate("/home");
//         }, 2000);
//       } else {
//         setMessage("❌ Invalid email or password.");
//       }
//     } catch (error) {
//       setMessage("❌ Invalid email or password.");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
//       <div className="bg-white p-6 rounded-lg shadow-md w-80">
//         <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        
//         {message && (
//           <p className={`text-center ${message.includes("✅") ? "text-green-500" : "text-red-500"}`}>
//             {message}
//           </p>
//         )}

//         <form onSubmit={handleLogin}>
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
//           <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600">
//             Login
//           </button>
//         </form>

//         <p className="mt-4 text-center">
//           Don't have an account? <a href="/register" className="text-blue-500">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;
////------------------------------------------------
