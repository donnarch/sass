import React from "react";
import { useTheme } from "../../hooks/useTheme";
import Card from "../ui/Card";

const BarChart = () => {
  const { isDark } = useTheme();

  return (
    <Card isDark={isDark}>
      <h3 className="text-lg font-bold mb-4">Revenue Trend</h3>
      <div className="h-64 flex items-end justify-around gap-2">
        {[65, 78, 90, 81, 95, 87, 92].map((h, i) => (
          <div
            key={i}
            className="flex-1 bg-linear-to-t from-blue-600 to-blue-400 rounded-t"
            style={{ height: `${h}%` }}
            title={`Week ${i + 1}`}
          />
        ))}
      </div>
    </Card>
  );
};

export default BarChart;
