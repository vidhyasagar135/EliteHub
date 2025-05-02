import React, { useState } from "react";
import axios from "axios";
import Footer from "./Fotter"; // Import Footer component

const Home = () => {
  const [domain, setDomain] = useState("");
  const [profiles, setProfiles] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0); // Track total pages

  const fetchProfiles = async (selectedPage = 1) => {
    if (!domain) {
      alert("Please select a domain!");
      return;
    }

    try {
      const response = await axios.get(
        `https://api.github.com/search/users?q=${domain}+in:bio&per_page=15&page=${selectedPage}`
      );
      setProfiles(response.data.items);
      setPage(selectedPage);
      setTotalPages(5); // Limit to 5 pages for now (GitHub API restriction)
    } catch (error) {
      alert("Error fetching GitHub profiles!");
    }
  };

  return (
    <div className="flex flex-col items-center mt-10">
      <div className="space-y-4">
        {/* Domain Dropdown */}
        <div className="flex items-center space-x-2">
          <label className="text-lg font-medium">Domain :</label>
          <select
            className="bg-cyan-200 p-2 rounded-md text-black"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          >
            <option value="">Select Domain Name</option>
            <option value="AI ML">AIML</option>
            <option value="Data Science">Data Science</option>
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="Web Development">Web Development</option>
            <option value="App Development">App Development</option>
            <option value="Competitive Programming">Competitive Programming</option>
          </select>
        </div>

        {/* Fetch Button */}
        <div className="flex justify-center">
          <button
            onClick={() => fetchProfiles(1)}
            className="bg-cyan-200 px-6 py-2 font-bold rounded-md text-black"
          >
            Fetch Profiles
          </button>
        </div>
      </div>

      {/* Display GitHub Profiles in Grid */}
      {profiles.length > 0 && (
        <div className="mt-6 w-3/4">
          <h2 className="text-xl font-bold text-center mb-4">Top GitHub Profiles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {profiles.map((profile) => (
              <div
                key={profile.id}
                className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center transform transition-transform duration-300 hover:scale-105"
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
              </div>
            ))}
          </div>

          {/* Pagination (Only shows if profiles exist) */}
          <Footer page={page} onPageChange={fetchProfiles} totalPages={totalPages} />
        </div>
      )}
    </div>
  );
};

export default Home;




// import React, { useState } from "react";
// import axios from "axios";
// import Footer from "./Fotter";// Correct import

// const Home = () => {
//   const [domain, setDomain] = useState("");
//   const [profiles, setProfiles] = useState([]);
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(5);
//   const [sortBy, setSortBy] = useState("followers");
//   const [filterLocation, setFilterLocation] = useState("");
//   const [loading, setLoading] = useState(false);

//   const fetchProfiles = async (selectedPage = 1) => {
//     if (!domain) {
//       alert("Please select a domain!");
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await axios.get(
//         `https://api.github.com/search/users?q=${encodeURIComponent(
//           domain
//         )}+in:bio&per_page=15&page=${selectedPage}`
//       );

//       let fetchedProfiles = response.data.items || [];

//       // Apply filtering (if location is selected)
//       if (filterLocation) {
//         fetchedProfiles = fetchedProfiles.filter((profile) =>
//           profile.location?.toLowerCase().includes(filterLocation.toLowerCase())
//         );
//       }

//       // Apply sorting
//       fetchedProfiles.sort((a, b) => {
//         if (sortBy === "followers") return b.followers - a.followers;
//         if (sortBy === "repositories") return b.public_repos - a.public_repos;
//         if (sortBy === "created_at")
//           return new Date(a.created_at) - new Date(b.created_at);
//         return 0;
//       });

//       setProfiles(fetchedProfiles);
//       setPage(selectedPage);
//       setTotalPages(5); // Limit for now
//     } catch (error) {
//       console.error("Error fetching profiles:", error);
//       alert("Error fetching GitHub profiles!");
//     } finally {
//       setLoading(false);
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

//         {/* Sorting Dropdown */}
//         <div className="flex items-center space-x-2">
//           <label className="text-lg font-medium">Sort By :</label>
//           <select
//             className="bg-cyan-200 p-2 rounded-md text-black"
//             value={sortBy}
//             onChange={(e) => setSortBy(e.target.value)}
//           >
//             <option value="followers">Followers</option>
//             <option value="repositories">Repositories</option>
//             <option value="created_at">Account Age</option>
//           </select>
//         </div>

//         {/* Filter Location */}
//         <div className="flex items-center space-x-2">
//           <label className="text-lg font-medium">Filter Location :</label>
//           <input
//             type="text"
//             placeholder="Enter location"
//             className="bg-cyan-200 p-2 rounded-md text-black"
//             value={filterLocation}
//             onChange={(e) => setFilterLocation(e.target.value)}
//           />
//         </div>

//         {/* Fetch Button */}
//         <div className="flex justify-center">
//           <button
//             onClick={() => fetchProfiles(1)}
//             className="bg-cyan-200 px-6 py-2 font-bold rounded-md text-black"
//             disabled={loading}
//           >
//             {loading ? "Loading..." : "Fetch Profiles"}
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
//               </div>
//             ))}
//           </div>

//           {/* Pagination Component */}
//           <Footer page={page} onPageChange={fetchProfiles} totalPages={totalPages} />
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;



// import React, { useState } from "react";
// import axios from "axios";
// import Footer from "./Fotter"; // Correct import

// const Home = () => {
//   const [domain, setDomain] = useState("");
//   const [profiles, setProfiles] = useState([]);
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(5);
//   const [sortBy, setSortBy] = useState("followers");
//   const [filterLocation, setFilterLocation] = useState("");
//   const [loading, setLoading] = useState(false);

//   const fetchProfiles = async (selectedPage = 1) => {
//     if (!domain) {
//       alert("Please select a domain!");
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await axios.get(
//         `https://api.github.com/search/users?q=${encodeURIComponent(
//           domain
//         )}+in:bio&per_page=15&page=${selectedPage}`
//       );

//       let fetchedProfiles = response.data.items || [];

//       // Apply filtering (if location is selected)
//       if (filterLocation) {
//         fetchedProfiles = fetchedProfiles.filter((profile) =>
//           profile.location?.toLowerCase().includes(filterLocation.toLowerCase())
//         );
//       }

//       // Apply sorting
//       fetchedProfiles.sort((a, b) => {
//         if (sortBy === "followers") return b.followers - a.followers;
//         if (sortBy === "repositories") return b.public_repos - a.public_repos;
//         if (sortBy === "created_at")
//           return new Date(a.created_at) - new Date(b.created_at);
//         return 0;
//       });

//       setProfiles(fetchedProfiles);
//       setPage(selectedPage);
//       setTotalPages(5); // Limit for now
//     } catch (error) {
//       console.error("Error fetching profiles:", error);
//       alert("Error fetching GitHub profiles!");
//     } finally {
//       setLoading(false);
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

//         {/* Sorting Dropdown */}
//         <div className="flex items-center space-x-2">
//           <label className="text-lg font-medium">Sort By :</label>
//           <select
//             className="bg-cyan-200 p-2 rounded-md text-black"
//             value={sortBy}
//             onChange={(e) => setSortBy(e.target.value)}
//           >
//             <option value="followers">Followers</option>
//             <option value="repositories">Repositories</option>
//             <option value="created_at">Account Age</option>
//           </select>
//         </div>

//         {/* Filter Location */}
//         <div className="flex items-center space-x-2">
//           <label className="text-lg font-medium">Filter Location :</label>
//           <input
//             type="text"
//             placeholder="Enter location"
//             className="bg-cyan-200 p-2 rounded-md text-black"
//             value={filterLocation}
//             onChange={(e) => setFilterLocation(e.target.value)}
//           />
//         </div>

//         {/* Fetch Button */}
//         <div className="flex justify-center">
//           <button
//             onClick={() => fetchProfiles(1)}
//             className="bg-cyan-200 px-6 py-2 font-bold rounded-md text-black"
//             disabled={loading}
//           >
//             {loading ? "Loading..." : "Fetch Profiles"}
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
//               </div>
//             ))}
//           </div>

//           {/* Pagination Component */}
//           <Footer page={page} onPageChange={fetchProfiles} totalPages={totalPages} />
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;
















//import React, { useState } from "react";
// import axios from "axios";
// import Footer from "./Fotter"; // Corrected import

// const Home = () => {
//   const [domain, setDomain] = useState("");
//   const [profiles, setProfiles] = useState([]);
//   const [page, setPage] = useState(1);
//   const [totalPages] = useState(5);
//   const [loading, setLoading] = useState(false);

//   const fetchProfiles = async (selectedPage = 1) => {
//     if (!domain) {
//       alert("Please select a domain!");
//       return;
//     }

//     setLoading(true);

//     try {
//       // Use encodeURIComponent to safely encode the domain parameter
//       const response = await axios.get(
//         `https://api.github.com/search/users?q=${encodeURIComponent(
//           domain
//         )}+in:bio&per_page=15&page=${selectedPage}`
//       );

//       const fetchedProfiles = response.data.items || [];

//       // Fetch additional details for each user concurrently
//       const detailedProfiles = await Promise.all(
//         fetchedProfiles.map(async (profile) => {
//           const { data } = await axios.get(profile.url);
//           return data;
//         })
//       );

//       // Sort profiles by followers (default sorting)
//       detailedProfiles.sort((a, b) => b.followers - a.followers);

//       setProfiles(detailedProfiles);
//       setPage(selectedPage);
//     }
//     catch (error) {
//       console.error("Error fetching profiles:", error);
//       alert("Error fetching GitHub profiles!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center mt-10">
//       <div className="space-y-4">
//         {/* Domain Dropdown */}
//         <div className="flex items-center space-x-2">
//           <label htmlFor="domain" className="text-lg font-medium">
//             Domain :
//           </label>
//           <select
//             id="domain"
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
//             <option value="Hackerrank Solutions">Hackerrank Solutions</option>
//             <option value="Leetcode Solutions">Leetcode Solutions</option>
//           </select>
//         </div>

//         {/* Fetch Button */}
//         <div className="flex justify-center">
//           <button
//             onClick={() => fetchProfiles(1)}
//             className="bg-cyan-200 px-6 py-2 font-bold rounded-md text-black"
//             disabled={loading}
//           >
//             {loading ? "Loading..." : "Fetch Profiles"}
//           </button>
//         </div>
//       </div>

//       {/* Display GitHub Profiles in Grid */}
//       {profiles.length > 0 && (
//         <div className="mt-6 w-3/4">
//           <h2 className="text-xl font-bold text-center mb-4">
//             Top GitHub Profiles
//           </h2>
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
//                 <p className="text-gray-600">
//                   ⭐ {profile.followers} Followers
//                 </p>
//                 <p className="text-gray-600">
//                   🏆 {profile.public_repos} Repos
//                 </p>
//               </div>
//             ))}
//           </div>

//           {/* Pagination Component */}
//           <Footer page={page} onPageChange={fetchProfiles} totalPages={totalPages} />
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;