// import Footer from "./Footer";

// const footer = () => {
//   return (
//     <div
//       className="flex justify-center bg-gray-900
//     text-white py-8"
//     >
//       copyright &copy; 2025 - RACHEL
//     </div>
//   );
// };

// export default footer;


import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 px-4 border-t border-gray-800">
      <div className="container mx-auto text-center text-sm">
        <p>
          Copyright &copy; {new Date().getFullYear()} -{" "}
          <span className="font-semibold text-white">
            Tharcille Ange Grace Tuyisenge
          </span>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
