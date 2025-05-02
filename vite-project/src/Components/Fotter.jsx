import React from "react";

const Footer = ({ page, onPageChange, totalPages }) => {
  if (totalPages === 0) return null; // Hide if no profiles fetched

  return (
    <div className="flex justify-center mt-6 space-x-2">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className={`px-4 py-2 font-bold rounded-md ${
          page === 1
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-gray-300 text-black hover:bg-gray-400"
        }`}
      >
        Previous
      </button>

      {/* Page Numbers */}
      {[1, 2, 3, 4, 5].map((pageNum) => (
        <button
          key={pageNum}
          onClick={() => onPageChange(pageNum)}
          className={`px-4 py-2 rounded-md font-bold ${
            page === pageNum
              ? "bg-blue-500 text-white"
              : "bg-gray-300 text-black hover:bg-gray-400"
          }`}
        >
          {pageNum}
        </button>
      ))}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(page + 1)}
        className="px-4 py-2 bg-gray-300 text-black rounded-md font-bold hover:bg-gray-400"
      >
        Next
      </button>
    </div>
  );
};

export default Footer;

// import React from "react";

// const Footer = ({ page, onPageChange }) => {
//   return (
//     <div className="flex justify-center mt-6 space-x-2">
//       <button
//         onClick={() => onPageChange(page - 1)}
//         disabled={page === 1}
//         className={`px-4 py-2 font-bold rounded-md ${
//           page === 1
//             ? "bg-gray-300 text-gray-500 cursor-not-allowed"
//             : "bg-gray-300 text-black hover:bg-gray-400"
//         }`}
//       >
//         Previous
//       </button>

//       {[1, 2, 3, 4, 5].map((pageNum) => (
//         <button
//           key={pageNum}
//           onClick={() => onPageChange(pageNum)}
//           className={`px-4 py-2 rounded-md font-bold ${
//             page === pageNum
//               ? "bg-blue-500 text-white"
//               : "bg-gray-300 text-black hover:bg-gray-400"
//           }`}
//         >
//           {pageNum}
//         </button>
//       ))}

//       <button
//         onClick={() => onPageChange(page + 1)}
//         className="px-4 py-2 bg-gray-300 text-black rounded-md font-bold hover:bg-gray-400"
//       >
//         Next
//       </button>
//     </div>
//   );
// };

// export default Footer;

// import React from "react";

// const Footer = ({ page, onPageChange }) => {
//   return (
//     <div className="flex justify-center mt-6 space-x-2">
//       {[1, 2, 3, 4, 5].map((pageNum) => (
//         <button
//           key={pageNum}
//           onClick={() => onPageChange(pageNum)}
//           className={`px-4 py-2 rounded-md font-bold ${
//             page === pageNum
//               ? "bg-blue-500 text-white"
//               : "bg-gray-300 text-black hover:bg-gray-400"
//           }`}
//         >
//           {pageNum}
//         </button>
//       ))}
//       <button
//         onClick={() => onPageChange(page + 1)}
//         className="px-4 py-2 bg-gray-300 text-black rounded-md font-bold hover:bg-gray-400"
//       >
//         Next
//       </button>
//     </div>
//   );
// };

// export default Footer;
