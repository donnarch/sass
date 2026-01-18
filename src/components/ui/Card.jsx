import React from "react";

const Card = ({ children, isDark }) => (
  <div
    className={`rounded-lg border p-6 ${
      isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
    }`}
  >
    {children}
  </div>
);

export default Card;
