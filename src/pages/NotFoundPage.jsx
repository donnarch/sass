import React from "react";
import { useTheme } from "../hooks/useTheme";
import Card from "../components/ui/Card";

const NotFoundPage = () => {
  const { isDark } = useTheme();

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${
        isDark ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      <Card isDark={isDark}>
        <div className="text-center">
          <div className="text-6xl font-bold text-blue-600 mb-4">404</div>
          <h1 className="text-2xl font-bold mb-2">Page Not Found</h1>
          <p className={isDark ? "text-gray-400" : "text-gray-600"}>
            The page you're looking for doesn't exist.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default NotFoundPage;
