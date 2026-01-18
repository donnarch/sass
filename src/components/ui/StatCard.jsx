import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import Card from "./Card";

const StatCard = ({ label, value, icon: Icon, change, trend, isDark }) => (
  <Card isDark={isDark}>
    <div className="flex justify-between items-start mb-4">
      <div>
        <p
          className={`text-sm font-medium ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}
        >
          {label}
        </p>
        <p className="text-3xl font-bold mt-2">{value}</p>
      </div>
      <div
        className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
      >
        <Icon className="text-blue-600" size={28} />
      </div>
    </div>
    <div className="flex items-center gap-2">
      {trend === "up" ? (
        <TrendingUp size={18} className="text-green-600" />
      ) : (
        <TrendingDown size={18} className="text-red-600" />
      )}
      <span
        className={
          trend === "up"
            ? "text-green-600 font-semibold"
            : "text-red-600 font-semibold"
        }
      >
        {Math.abs(change)}%
      </span>
    </div>
  </Card>
);

export default StatCard;
