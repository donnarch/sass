import React from "react";
import { useTheme } from "../../hooks/useTheme";
import Card from "../ui/Card";

const ProgressBar = () => {
  const { isDark } = useTheme();

  const data = [
    { label: "Free", value: 45, color: "bg-blue-600" },
    { label: "Starter", value: 30, color: "bg-blue-400" },
    { label: "Pro", value: 20, color: "bg-blue-300" },
    { label: "Business", value: 5, color: "bg-blue-200" },
  ];

  return (
    <Card isDark={isDark}>
      <h3 className="text-lg font-bold mb-4">User Distribution</h3>
      <div className="space-y-4">
        {data.map((item, i) => (
          <div key={i}>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium">{item.label}</span>
              <span className="text-sm font-bold">{item.value}%</span>
            </div>
            <div
              className={`h-2 rounded-full ${
                isDark ? "bg-gray-700" : "bg-gray-200"
              }`}
            >
              <div
                className={`h-full rounded-full ${item.color}`}
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ProgressBar;
