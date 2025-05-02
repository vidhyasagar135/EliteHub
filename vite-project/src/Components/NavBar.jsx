import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/Logo.png";

const Navbar = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuthChange = () => setIsAuthenticated(!!localStorage.getItem("token"));

    // Listen for both cross-tab and same-tab auth changes
    window.addEventListener("storage", handleAuthChange);
    window.addEventListener("authChange", handleAuthChange);

    return () => {
      window.removeEventListener("storage", handleAuthChange);
      window.removeEventListener("authChange", handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);

    // Notify other components
    window.dispatchEvent(new Event("authChange"));

    navigate("/"); // Redirect to home
  };

  return (
    <nav className="bg-white shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/">
          <img src={logo} alt="EliteHub Logo" className="h-10 cursor-pointer" />
        </Link>

        <div className="flex space-x-4">
          <Link to="/saved">
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-5 py-2 rounded-full font-medium shadow-md hover:scale-105">
              Saved Profiles
            </button>
          </Link>

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-5 py-2 rounded-full font-medium shadow-md hover:scale-105"
            >
              Logout
            </button>
          ) : (
            <Link to="/login">
              <button className="bg-blue-500 text-white px-5 py-2 rounded-full font-medium shadow-md hover:scale-105">
                Login
              </button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import logo from "../assets/Logo.png";

// const Navbar = () => {
//   const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));

//   useEffect(() => {
//     // Listen for changes in authentication status
//     const handleAuthChange = () => setIsAuthenticated(!!localStorage.getItem("token"));

//     window.addEventListener("storage", handleAuthChange); // Detect token updates in other tabs
//     return () => window.removeEventListener("storage", handleAuthChange);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     setIsAuthenticated(false);
//     window.location.href = "http://localhost:5173/"; // Redirect to home page
//   };

//   return (
//     <nav className="bg-white shadow-md p-4">
//       <div className="container mx-auto flex justify-between items-center">
//         {/* Logo / Title */}
//         <Link to="/">
//           <img src={logo} alt="EliteHub Logo" className="h-10 cursor-pointer" />
//         </Link>

//         {/* Buttons */}
//         <div className="flex space-x-4">
//           <Link to="/saved">
//             <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-5 py-2 rounded-full font-medium shadow-md hover:scale-105">
//               Saved Profiles
//             </button>
//           </Link>

//           {isAuthenticated ? (
//             <button
//               onClick={handleLogout}
//               className="bg-red-500 text-white px-5 py-2 rounded-full font-medium shadow-md hover:scale-105"
//             >
//               Logout
//             </button>
//           ) : (
//             <Link to="/login">
//               <button className="bg-blue-500 text-white px-5 py-2 rounded-full font-medium shadow-md hover:scale-105">
//                 Login
//               </button>
//             </Link>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
