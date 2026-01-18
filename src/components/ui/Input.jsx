import React from "react";

const Input = ({ isDark, ...props }) => (
  <input
    className={`w-full px-4 py-2.5 border rounded-lg transition-colors ${
      isDark
        ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
        : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
    } focus:outline-none focus:ring-2 focus:ring-blue-500`}
    {...props}
  />
);

export default Input;
