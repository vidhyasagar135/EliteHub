
import React, { useState, useEffect } from "react";
import axios from "axios";

const Saved = () => {
  const [savedProfiles, setSavedProfiles] = useState([]);

  useEffect(() => {
    const fetchSavedProfiles = async () => {
      const token = localStorage.getItem("token"); // ✅ Get JWT token
      if (!token) {
        console.warn("No token found. User might not be logged in.");
        return;
      }

      try {
        const response = await axios.get("http://localhost:5000/saved-profiles", {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ Add token to header
          },
        });
        setSavedProfiles(response.data);
      } catch (error) {
        console.error("Error fetching saved profiles", error.response?.data || error.message);
      }
    };

    fetchSavedProfiles();
  }, []);

  // Function to handle unsaving a profile
  const handleUnsaveProfile = async (profileId) => {
    const token = localStorage.getItem("token"); // ✅ Get token
    if (!token) {
      console.warn("No token found. Cannot unsave profile.");
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/delete-profile/${profileId}`, {
        headers: {
          Authorization: `Bearer ${token}`, // ✅ Use token here too
        },
      });

      // Update the state to remove the unsaved profile
      setSavedProfiles((prevProfiles) =>
        prevProfiles.filter((profile) => profile.id !== profileId)
      );
    } catch (error) {
      console.error("Error unsaving profile", error.response?.data || error.message);
    }
  };

  return (
    <div className="flex flex-col items-center mt-10">
      <h2 className="text-2xl font-bold">Saved Profiles</h2>
      {savedProfiles.length === 0 ? (
        <p className="text-gray-500 mt-4">No saved profiles yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-6">
          {savedProfiles.map((profile) => (
            <div
              key={profile.id}
              className="bg-white p-8 rounded-xl shadow-md flex flex-col items-center transform transition-transform duration-300 hover:scale-105"
            >
              <img
                src={profile.avatar_url}
                alt={profile.login}
                className="w-20 h-20 rounded-full border-2 border-blue-400"
              />
              <a
                href={profile.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-semibold mt-3 hover:underline"
              >
                {profile.login}
              </a>

              {/* Unsave Button */}
              <button
                onClick={() => handleUnsaveProfile(profile.id)}
                className="mt-4 bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded-full transition-transform duration-300"
              >
                Unsave
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Saved;

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const Saved = () => {
//   const [savedProfiles, setSavedProfiles] = useState([]);

//   useEffect(() => {
//     const fetchSavedProfiles = async () => {
//       try {
//         const response = await axios.get("http://localhost:5000/saved-profiles");
//         setSavedProfiles(response.data);
//       } catch (error) {
//         console.error("Error fetching saved profiles", error);
//       }
//     };

//     fetchSavedProfiles();
//   }, []);

//   // Function to handle unsaving a profile
//   const handleUnsaveProfile = async (profileId) => {
//     try {
//       await axios.delete(`http://localhost:5000/delete-profile/${profileId}`);
//       // Update the state to remove the unsaved profile
//       setSavedProfiles((prevProfiles) => 
//         prevProfiles.filter((profile) => profile.id !== profileId)
//       );
//     } catch (error) {
//       console.error("Error unsaving profile", error);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center mt-10">
//       <h2 className="text-2xl font-bold">Saved Profiles</h2>
//       {savedProfiles.length === 0 ? (
//         <p className="text-gray-500 mt-4">No saved profiles yet.</p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-6">
//           {savedProfiles.map((profile) => (
//             <div
//               key={profile.id}
//               className="bg-white p-8 rounded-xl shadow-md flex flex-col items-center transform transition-transform duration-300 hover:scale-105"
//             >
//               <img
//                 src={profile.avatar_url}
//                 alt={profile.login}
//                 className="w-20 h-20 rounded-full border-2 border-blue-400"
//               />
//               <a
//                 href={profile.html_url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-blue-600 font-semibold mt-3 hover:underline"
//               >
//                 {profile.login}
//               </a>

//               {/* Unsave Button */}
//               <button
//                 onClick={() => handleUnsaveProfile(profile.id)}
//                 className="mt-4 bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded-full transition-transform duration-300"
//               >
//                 Unsave
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Saved;
// ---------------------------------------------------------------------------


// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const Saved = () => {
//   const [savedProfiles, setSavedProfiles] = useState([]);

//   useEffect(() => {
//     const fetchSavedProfiles = async () => {
//       try {
//         const response = await axios.get("http://localhost:5000/saved-profiles");
//         setSavedProfiles(response.data);
//       } catch (error) {
//         console.error("Error fetching saved profiles", error);
//       }
//     };

//     fetchSavedProfiles();
//   }, []);

//   return (
//     <div className="flex flex-col items-center mt-10">
//       <h2 className="text-2xl font-bold">Saved Profiles</h2>
//       {savedProfiles.length === 0 ? (
//         <p className="text-gray-500 mt-4">No saved profiles yet.</p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-6">
//           {savedProfiles.map((profile) => (
//             <div
//               key={profile.id}
//               className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center transform transition-transform duration-300 hover:scale-105"
//             >
//               <img
//                 src={profile.avatar_url}
//                 alt={profile.login}
//                 className="w-20 h-20 rounded-full border-2 border-blue-400"
//               />
//               <a
//                 href={profile.html_url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-blue-600 font-semibold mt-3 hover:underline"
//               >
//                 {profile.login}
//               </a>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Saved;
// import React, { useState, useEffect } from "react";

// const Saved = () => {
//   const [savedProfiles, setSavedProfiles] = useState([]);

//   useEffect(() => {
//     const storedProfiles = JSON.parse(localStorage.getItem("savedProfiles")) || [];
//     setSavedProfiles(storedProfiles);
//   }, []);

//   return (
//     <div className="flex flex-col items-center mt-10">
//       <h2 className="text-2xl font-bold">Saved Profiles</h2>
//       {savedProfiles.length === 0 ? (
//         <p className="text-gray-500 mt-4">No saved profiles yet.</p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-6">
//           {savedProfiles.map((profile) => (
//             <div
//               key={profile.id}
//               className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center transform transition-transform duration-300 hover:scale-105"
//             >
//               <img
//                 src={profile.avatar_url}
//                 alt={profile.login}
//                 className="w-20 h-20 rounded-full border-2 border-blue-400"
//               />
//               <a
//                 href={profile.html_url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-blue-600 font-semibold mt-3 hover:underline"
//               >
//                 {profile.login}
//               </a>

//               <div className="text-sm text-center mt-2">
//                 <p className="text-gray-600">Followers: {profile.followers}</p>
//                 <p className="text-gray-600">Following: {profile.following}</p>
//                 <p className="text-gray-600">Repos: {profile.public_repos}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Saved;