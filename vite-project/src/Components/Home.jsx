import React, { useState, useEffect } from "react";
import axios from "axios";
import { AiOutlineSave, AiOutlineDelete } from "react-icons/ai";
import Footer from "./Fotter";

const Home = () => {
  const [domain, setDomain] = useState("");
  const [profiles, setProfiles] = useState([]);
  const [savedProfiles, setSavedProfiles] = useState(new Set());
  const [page, setPage] = useState(1);
  const [totalPages] = useState(5);
  const [loading, setLoading] = useState(false);
  const [detailedProfiles, setDetailedProfiles] = useState({});

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchSavedProfiles();
  }, []);

  const fetchSavedProfiles = async () => {
    try {
      const res = await axios.get("http://localhost:5000/saved-profiles", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const ids = new Set(res.data.map((p) => p.id));
      setSavedProfiles(ids);
    } catch (err) {
      console.error("❌ Error fetching saved profiles:", err);
    }
  };

  const fetchProfiles = async (selectedPage = 1) => {
    if (!domain) return alert("Please select a domain!");
    try {
      setLoading(true);
      const res = await axios.get(
        `https://api.github.com/search/users?q=${domain}+in:bio&per_page=15&page=${selectedPage}`
      );
      setProfiles(res.data.items);
      setPage(selectedPage);

      // Fetch additional data for each profile
      const detailedData = {};
      await Promise.all(
        res.data.items.map(async (user) => {
          try {
            const userDetails = await axios.get(`https://api.github.com/users/${user.login}`);
            detailedData[user.id] = {
              followers: userDetails.data.followers,
              public_repos: userDetails.data.public_repos,
            };
          } catch (error) {
            console.error(`❌ Error fetching details for ${user.login}`, error);
          }
        })
      );
      setDetailedProfiles(detailedData);

      setLoading(false);
    } catch (err) {
      console.error("❌ GitHub API error:", err);
      alert("Error fetching GitHub profiles!");
      setLoading(false);
    }
  };

  const toggleSaveProfile = async (profile) => {
    try {
      if (savedProfiles.has(profile.id)) {
        await axios.delete(`http://localhost:5000/delete-profile/${profile.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSavedProfiles((prev) => {
          const updated = new Set(prev);
          updated.delete(profile.id);
          return updated;
        });
      } else {
        const { id, login, avatar_url, html_url } = profile;
        await axios.post(
          "http://localhost:5000/save-profile",
          { id, login, avatar_url, html_url },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setSavedProfiles((prev) => new Set(prev).add(profile.id));
      }
    } catch (err) {
      console.error("❌ Save/Delete error:", err);
      alert("Action failed. Make sure you're logged in.");
    }
  };

  return (
    <div className="flex flex-col items-center mt-10">
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <label className="text-lg font-medium">Domain :</label>
          <select
            className="bg-cyan-200 p-2 rounded-md"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          >
            <option value="">Select Domain</option>
            <option value="AI ML">AIML</option>
            <option value="Data Science">Data Science</option>
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="Web Development">Web Development</option>
            <option value="App Development">App Development</option>
            <option value="Hackerank Solutions">Hackerank Solutions</option>
            <option value="Leetcode Solutions">Leetcode Solutions</option>
          </select>
        </div>
        <button
          onClick={() => fetchProfiles(1)}
          className="bg-cyan-300 px-4 py-2 rounded-md"
        >
          Fetch Profiles
        </button>
      </div>

      {loading ? (
        <div className="mt-6 text-lg text-gray-600 font-semibold">Loading profiles...</div>
      ) : (
        profiles.length > 0 && (
          <div className="mt-6 w-3/4">
            <h2 className="text-xl font-bold text-center mb-4">Top GitHub Profiles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {profiles.map((profile) => (
                <div
                  key={profile.id}
                  className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center"
                >
                  <img
                    src={profile.avatar_url}
                    alt={profile.login}
                    className="w-20 h-20 rounded-full"
                  />
                  <a
                    href={profile.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 text-blue-600"
                  >
                    {profile.login}
                  </a>

                  {/* Followers and Repos */}
                  {detailedProfiles[profile.id] && (
                    <div className="mt-2 text-sm text-gray-700 text-center">
                      <p>👥 Followers: {detailedProfiles[profile.id].followers}</p>
                      <p>📦 Repos: {detailedProfiles[profile.id].public_repos}</p>
                    </div>
                  )}

                  <button
                    onClick={() => toggleSaveProfile(profile)}
                    className={`mt-2 px-4 py-2 rounded-full flex items-center space-x-2 ${
                      savedProfiles.has(profile.id)
                        ? "bg-red-500"
                        : "bg-green-500"
                    } text-white`}
                  >
                    {savedProfiles.has(profile.id) ? (
                      <>
                        <AiOutlineDelete size={20} />
                        <span>Unsave</span>
                      </>
                    ) : (
                      <>
                        <AiOutlineSave size={20} />
                        <span>Save</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
            <Footer
              page={page}
              onPageChange={fetchProfiles}
              totalPages={totalPages}
            />
          </div>
        )
      )}
    </div>
  );
};

export default Home;
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { AiOutlineSave, AiOutlineDelete } from "react-icons/ai";
// import Footer from "./Fotter";

// const Home = () => {
//   const [domain, setDomain] = useState("");
//   const [profiles, setProfiles] = useState([]);
//   const [savedProfiles, setSavedProfiles] = useState(new Set());
//   const [page, setPage] = useState(1);
//   const [totalPages] = useState(5);
//   const [loading, setLoading] = useState(false);

//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     fetchSavedProfiles();
//   }, []);

//   const fetchSavedProfiles = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/saved-profiles", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const ids = new Set(res.data.map((p) => p.id));
//       setSavedProfiles(ids);
//     } catch (err) {
//       console.error("❌ Error fetching saved profiles:", err);
//     }
//   };

//   const fetchProfiles = async (selectedPage = 1) => {
//     if (!domain) return alert("Please select a domain!");
//     try {
//       setLoading(true);
//       const res = await axios.get(
//         `https://api.github.com/search/users?q=${domain}+in:bio&per_page=15&page=${selectedPage}`
//       );
//       setProfiles(res.data.items);
//       setPage(selectedPage);
//       setLoading(false);
//     } catch (err) {
//       console.error("❌ GitHub API error:", err);
//       alert("Error fetching GitHub profiles!");
//       setLoading(false);
//     }
//   };

//   const toggleSaveProfile = async (profile) => {
//     try {
//       if (savedProfiles.has(profile.id)) {
//         await axios.delete(`http://localhost:5000/delete-profile/${profile.id}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setSavedProfiles((prev) => {
//           const updated = new Set(prev);
//           updated.delete(profile.id);
//           return updated;
//         });
//       } else {
//         // send only required fields
//         const { id, login, avatar_url, html_url } = profile;
//         await axios.post(
//           "http://localhost:5000/save-profile",
//           { id, login, avatar_url, html_url },
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );
//         setSavedProfiles((prev) => new Set(prev).add(profile.id));
//       }
//     } catch (err) {
//       console.error("❌ Save/Delete error:", err);
//       alert("Action failed. Make sure you're logged in.");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center mt-10">
//       <div className="space-y-4">
//         <div className="flex items-center space-x-2">
//           <label className="text-lg font-medium">Domain :</label>
//           <select
//             className="bg-cyan-200 p-2 rounded-md"
//             value={domain}
//             onChange={(e) => setDomain(e.target.value)}
//           >
//             <option value="">Select Domain</option>
//             <option value="AI ML">AIML</option>
//             <option value="Data Science">Data Science</option>
//             <option value="Cybersecurity">Cybersecurity</option>
//             <option value="Web Development">Web Development</option>
//             <option value="App Development">App Development</option>
//           </select>
//         </div>
//         <button
//           onClick={() => fetchProfiles(1)}
//           className="bg-cyan-300 px-4 py-2 rounded-md"
//         >
//           Fetch Profiles
//         </button>
//       </div>

//       {loading ? (
//         <div className="mt-6 text-lg text-gray-600 font-semibold">Loading profiles...</div>
//       ) : (
//         profiles.length > 0 && (
//           <div className="mt-6 w-3/4">
//             <h2 className="text-xl font-bold text-center mb-4">Top GitHub Profiles</h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
//               {profiles.map((profile) => (
//                 <div
//                   key={profile.id}
//                   className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center"
//                 >
//                   <img
//                     src={profile.avatar_url}
//                     alt={profile.login}
//                     className="w-20 h-20 rounded-full"
//                   />
//                   <a
//                     href={profile.html_url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="mt-2 text-blue-600"
//                   >
//                     {profile.login}
//                   </a>
//                   <button
//                     onClick={() => toggleSaveProfile(profile)}
//                     className={`mt-2 px-4 py-2 rounded-full flex items-center space-x-2 ${
//                       savedProfiles.has(profile.id)
//                         ? "bg-red-500"
//                         : "bg-green-500"
//                     } text-white`}
//                   >
//                     {savedProfiles.has(profile.id) ? (
//                       <>
//                         <AiOutlineDelete size={20} />
//                         <span>Unsave</span>
//                       </>
//                     ) : (
//                       <>
//                         <AiOutlineSave size={20} />
//                         <span>Save</span>
//                       </>
//                     )}
//                   </button>
//                 </div>
//               ))}
//             </div>
//             <Footer
//               page={page}
//               onPageChange={fetchProfiles}
//               totalPages={totalPages}
//             />
//           </div>
//         )
//       )}
//     </div>
//   );
// };

// export default Home;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { AiOutlineSave } from "react-icons/ai";
// import { AiOutlineDelete } from "react-icons/ai"; // Import the delete icon
// import Footer from "./Fotter";

// const Home = () => {
//   const [domain, setDomain] = useState("");
//   const [profiles, setProfiles] = useState([]);
//   const [savedProfiles, setSavedProfiles] = useState(new Set()); // Track saved profiles
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(0);

//   useEffect(() => {
//     fetchSavedProfiles(); // Fetch saved profiles when component loads
//   }, []);

//   // Fetch saved profiles from the database
//   const fetchSavedProfiles = async () => {
//     try {
//       const response = await axios.get("http://localhost:5000/saved-profiles");
//       const savedIds = new Set(response.data.map((profile) => profile.id));
//       setSavedProfiles(savedIds);
//     } catch (error) {
//       console.error("Error fetching saved profiles", error);
//     }
//   };

//   const fetchProfiles = async (selectedPage = 1) => {
//     if (!domain) {
//       alert("Please select a domain!");
//       return;
//     }

//     try {
//       const response = await axios.get(
//         `https://api.github.com/search/users?q=${domain}+in:bio&per_page=15&page=${selectedPage}`
//       );
//       setProfiles(response.data.items);
//       setPage(selectedPage);
//       setTotalPages(5);
//     } catch (error) {
//       alert("Error fetching GitHub profiles!");
//     }
//   };

//   const toggleSaveProfile = async (profile) => {
//     if (savedProfiles.has(profile.id)) {
//       // If profile is already saved, remove it (unsave)
//       try {
//         await axios.delete(`http://localhost:5000/delete-profile/${profile.id}`);
//         setSavedProfiles((prev) => {
//           const newSet = new Set(prev);
//           newSet.delete(profile.id);
//           return newSet;
//         });
//       } catch (error) {
//         alert("Error unsaving profile!");
//       }
//     } else {
//       // If profile is not saved, save it
//       try {
//         await axios.post("http://localhost:5000/save-profile", profile);
//         setSavedProfiles((prev) => new Set(prev).add(profile.id));
//       } catch (error) {
//         alert("Error saving profile!");
//       }
//     }
//   };

//   return (
//     <div className="flex flex-col items-center mt-10">
//       <div className="space-y-4">
//         <div className="flex items-center space-x-2">
//           <label className="text-lg font-medium">Domain :</label>
//           <select
//             className="bg-cyan-200 p-2 rounded-md text-black"
//             value={domain}
//             onChange={(e) => setDomain(e.target.value)}
//           >
//             <option value="">Select Domain Name</option>
//             <option value="AI ML">AIML</option>
//             <option value="Data Science">Data Science</option>
//             <option value="Cybersecurity">Cybersecurity</option>
//             <option value="Web Development">Web Development</option>
//             <option value="App Development">App Development</option>
//             <option value="Hackerank Solutions">Hackerank Solutions</option>
//             <option value="Leetcode Solutions">Leetcode Solutions</option>
//           </select>
//         </div>

//         <div className="flex justify-center">
//           <button
//             onClick={() => fetchProfiles(1)}
//             className="bg-cyan-200 px-6 py-2 font-bold rounded-md text-black"
//           >
//             Fetch Profiles
//           </button>
//         </div>
//       </div>

//       {profiles.length > 0 && (
//         <div className="mt-6 w-3/4">
//           <h2 className="text-xl font-bold text-center mb-4">Top GitHub Profiles</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
//             {profiles.map((profile) => (
//               <div
//                 key={profile.id}
//                 className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center transform transition-transform duration-300 hover:scale-105"
//               >
//                 <img
//                   src={profile.avatar_url}
//                   alt={profile.login}
//                   className="w-20 h-20 rounded-full border-2 border-blue-400"
//                 />
//                 <a
//                   href={profile.html_url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-blue-600 font-semibold mt-3 hover:underline"
//                 >
//                   {profile.login}
//                 </a>

//                 {/* Save / Unsave Button */}
//                 <button
//                   onClick={() => toggleSaveProfile(profile)}
//                   className={`mt-2 px-4 py-2 rounded-full flex items-center space-x-2 transition ${
//                     savedProfiles.has(profile.id)
//                       ? "bg-red-500 hover:bg-red-700"
//                       : "bg-purple-500 hover:bg-green-600"
//                   } text-white`}
//                 >
//                   {savedProfiles.has(profile.id) ? (
//                     <>
//                       <AiOutlineDelete size={20} />
//                       <span>Unsave</span>
//                     </>
//                   ) : (
//                     <>
//                       <AiOutlineSave size={20} />
//                       <span>Save</span>
//                     </>
//                   )}
//                 </button>
//               </div>
//             ))}
//           </div>

//           <Footer page={page} onPageChange={fetchProfiles} totalPages={totalPages} />
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;

// import React, { useState } from "react";
// import axios from "axios";
// import { AiOutlineSave } from "react-icons/ai"; // Import the save icon
// import Footer from "./Fotter"; // Import Footer component

// const Home = () => {
//   const [domain, setDomain] = useState("");
//   const [profiles, setProfiles] = useState([]);
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(0); // Track total pages

//   // Function to fetch profiles from GitHub API based on the selected domain and page number
//   const fetchProfiles = async (selectedPage = 1) => {
//     if (!domain) {
//       alert("Please select a domain!");
//       return;
//     }

//     try {
//       const response = await axios.get(
//         `https://api.github.com/search/users?q=${domain}+in:bio&per_page=15&page=${selectedPage}`
//       );
//       setProfiles(response.data.items);
//       setPage(selectedPage);
//       setTotalPages(5); // Limit to 5 pages (GitHub API restriction)
//     } catch (error) {
//       alert("Error fetching GitHub profiles!");
//     }
//   };

//   // Function to save a selected profile
//   const saveProfile = async (profile) => {
//     try {
//       await axios.post("http://localhost:5000/save-profile", profile);
//       alert("Profile saved successfully!");
//     } catch (error) {
//       alert("Error saving profile!");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center mt-10">
//       <div className="space-y-4">
//         {/* Domain Dropdown */}
//         <div className="flex items-center space-x-2">
//           <label className="text-lg font-medium">Domain :</label>
//           <select
//             className="bg-cyan-200 p-2 rounded-md text-black"
//             value={domain}
//             onChange={(e) => setDomain(e.target.value)}
//           >
//             <option value="">Select Domain Name</option>
//             <option value="AI ML">AIML</option>
//             <option value="Data Science">Data Science</option>
//             <option value="Cybersecurity">Cybersecurity</option>
//             <option value="Web Development">Web Development</option>
//             <option value="App Development">App Development</option>
//             <option value="Competitive Programming">Competitive Programming</option>
//           </select>
//         </div>

//         {/* Fetch Button */}
//         <div className="flex justify-center">
//           <button
//             onClick={() => fetchProfiles(1)}
//             className="bg-cyan-200 px-6 py-2 font-bold rounded-md text-black"
//           >
//             Fetch Profiles
//           </button>
//         </div>
//       </div>

//       {/* Display GitHub Profiles in Grid */}
//       {profiles.length > 0 && (
//         <div className="mt-6 w-3/4">
//           <h2 className="text-xl font-bold text-center mb-4">Top GitHub Profiles</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
//             {profiles.map((profile) => (
//               <div
//                 key={profile.id}
//                 className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center transform transition-transform duration-300 hover:scale-105"
//               >
//                 <img
//                   src={profile.avatar_url}
//                   alt={profile.login}
//                   className="w-20 h-20 rounded-full border-2 border-blue-400"
//                 />
//                 <a
//                   href={profile.html_url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-blue-600 font-semibold mt-3 hover:underline"
//                 >
//                   {profile.login}
//                 </a>
//                 {/* Save Button with icon */}
//                 <button
//                   onClick={() => saveProfile(profile)}
//                   className="mt-2 bg-purple-500 text-white px-4 py-2 rounded-full flex items-center space-x-2 hover:bg-green-600 transition"
//                 >
//                   <AiOutlineSave size={20} />
//                   <span>Save</span>
//                 </button>
//               </div>
//             ))}
//           </div>

//           {/* Pagination (Only shows if profiles exist) */}
//           <Footer page={page} onPageChange={fetchProfiles} totalPages={totalPages} />
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;