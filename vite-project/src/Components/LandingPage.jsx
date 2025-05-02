import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import landingLogo from "../assets/landing_logo.png"; // Importing the logo

const LandingPage = () => {
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const phrase = "Top GitHub Profiles";
  const typingSpeed = 100;
  const erasingSpeed = 50;
  const delay = 1000;

  useEffect(() => {
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
      setText(phrase.slice(0, charIndex));

      if (!isDeleting && charIndex === phrase.length) {
        setTimeout(() => {
          isDeleting = true;
          type();
        }, delay);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        type();
      } else {
        setTimeout(() => {
          charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
          type();
        }, isDeleting ? erasingSpeed : typingSpeed);
      }
    };
    
    type();
  }, []);

  const handleGetStarted = () => {
    const isAuthenticated = localStorage.getItem("token");
    if (isAuthenticated) {
      navigate("/home");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="h-screen flex flex-row items-center justify-between bg-white text-gray-900 p-6 relative overflow-hidden">
      {/* Left Side - Text Content */}
      <div className="flex flex-col items-start">
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-wide drop-shadow-lg mb-4">
          Discover & Save
        </h1>
        <motion.h2
          className="text-4xl md:text-6xl font-semibold tracking-wide drop-shadow-lg text-violet-600"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          {text}|
        </motion.h2>
        <motion.p
          className="mt-4 text-lg md:text-xl font-light max-w-xl drop-shadow-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Join our community to effortlessly find and save the best GitHub profiles tailored to your interests.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8"
        >
          <motion.button
            onClick={handleGetStarted}
            className="px-8 py-4 text-lg font-medium bg-violet-600 text-white rounded-lg shadow-xl hover:bg-violet-700 transition-transform transform hover:scale-110"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
        </motion.div>
      </div>
      
      {/* Right Side - Logo Image */}
      <motion.img 
        src={landingLogo} 
        alt="Landing Logo" 
        className="w-1/3 md:w-1/4 drop-shadow-lg" 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
    </div>
  );
};

export default LandingPage;
// import React from "react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";

// const LandingPage = () => {
//   const navigate = useNavigate();

//   const handleGetStarted = () => {
//     const isAuthenticated = localStorage.getItem("token"); // Check if user is logged in

//     if (isAuthenticated) {
//       navigate("/home"); // Redirect to Home if logged in
//     } else {
//       navigate("/login"); // Redirect to Login if not logged in
//     }
//   };

//   return (
//     <div className="h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800 text-center p-6">
//       <motion.h1
//         className="text-5xl md:text-7xl font-serif font-bold"
//         initial={{ opacity: 0, y: -30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//       >
//         Discover and Save Top GitHub Profiles
//       </motion.h1>

//       <motion.p
//         className="mt-4 text-lg md:text-xl font-light max-w-xl"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, delay: 0.3 }}
//       >
//         Join our community to effortlessly find and save the best GitHub profiles tailored to your interests.
//       </motion.p>

//       <motion.div
//         initial={{ opacity: 0, scale: 0.8 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.8, delay: 0.5 }}
//         className="mt-8"
//       >
//         <button
//           onClick={handleGetStarted}
//           className="px-8 py-4 text-lg font-medium bg-violet-600 text-white rounded-lg shadow-lg hover:bg-violet-700 transition-transform transform hover:scale-105"
//         >
//           Get Started
//         </button>
//       </motion.div>
//     </div>
//   );
// };

// export default LandingPage;
// import React from "react";
// import { motion } from "framer-motion";
// import { Link, useNavigate } from "react-router-dom";

// const LandingPage = () => {
//   const navigate = useNavigate();

//   const handleGetStarted = () => {
//         const isAuthenticated = localStorage.getItem("token"); // Check if user is logged in
    
//         if (isAuthenticated) {
//           navigate("/home"); // Redirect to Home if logged in
//         } else {
//           navigate("/login"); // Redirect to Login if not logged in
//         }
//       };
    

//   return (
//     <div className="h-screen flex flex-col items-center justify-center bg-black text-white text-center">
//       <motion.h1
//         className="text-4xl md:text-6xl font-bold"
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//       >
//         Seamlessly Find and Save GitHub’s Top Profiles
//       </motion.h1>

//       <motion.div
//         initial={{ opacity: 0, scale: 0.8 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.8, delay: 0.5 }}
//         className="mt-6"
//       >
//         <button
//           onClick={handleGetStarted}
//           className="px-6 py-3 text-lg font-medium bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 transition-transform transform hover:scale-105"
//         >
//           Get Started
//         </button>
//       </motion.div>
//     </div>
//   );
// };

// export default LandingPage;
// import React from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";

// const LandingPage = () => {
//   return (
//     <div className="h-screen flex flex-col items-center justify-center bg-black text-white text-center">
//       <motion.h1
//         className="text-4xl md:text-6xl font-bold"
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//       >
//         Find and save top GitHub profiles effortlessly
//       </motion.h1>

//       <motion.div
//         initial={{ opacity: 0, scale: 0.8 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.8, delay: 0.5 }}
//         className="mt-6"
//       >
//         <Link to="/search">
//           <button className="px-6 py-3 text-lg font-medium bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 transition-transform transform hover:scale-105">
//             Get Started
//           </button>
//         </Link>
//       </motion.div>
//     </div>
//   );
// };

// export default LandingPage;
