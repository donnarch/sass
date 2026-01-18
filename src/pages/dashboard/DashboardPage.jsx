import React, { useState } from "react";
import { Users, CreditCard, BarChart3, TrendingUp } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import StatCard from "../../components/ui/StatCard";
import Card from "../../components/ui/Card";
import { mockDashboardStats, revenueData } from "../../data/mockDashboardStats";
import { mockPlansData } from "../../data/mockPlansData";

const DashboardPage = ({ isDark }) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          Welcome to your admin dashboard
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          isDark={isDark}
          label="Total Users"
          value={mockDashboardStats.totalUsers.count}
          icon={Users}
          change={mockDashboardStats.totalUsers.change}
          trend={mockDashboardStats.totalUsers.trend}
        />
        <StatCard
          isDark={isDark}
          label="Active Subscriptions"
          value={mockDashboardStats.activeSubscriptions.count}
          icon={CreditCard}
          change={mockDashboardStats.activeSubscriptions.change}
          trend={mockDashboardStats.activeSubscriptions.trend}
        />
        <StatCard
          isDark={isDark}
          label="Revenue"
          value={mockDashboardStats.revenue.count}
          icon={BarChart3}
          change={mockDashboardStats.revenue.change}
          trend={mockDashboardStats.revenue.trend}
        />
        <StatCard
          isDark={isDark}
          label="Conversion"
          value={mockDashboardStats.conversionRate.count}
          icon={TrendingUp}
          change={mockDashboardStats.conversionRate.change}
          trend={mockDashboardStats.conversionRate.trend}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card isDark={isDark}>
          <h3 className="text-lg font-bold mb-4">Revenue Trend</h3>
          <div className="h-64 flex items-end justify-around gap-2 p-4">
            {revenueData.map((data, i) => {
              const maxRevenue = Math.max(...revenueData.map((d) => d.revenue));
              const height = (data.revenue / maxRevenue) * 100;
              return (
                <div
                  key={i}
                  className="flex-1 bg-linear-to-t from-blue-600 to-blue-400 rounded-t relative group"
                  style={{ height: `${height}%`, minHeight: "40px" }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs font-bold opacity-0 group-hover:opacity-100 whitespace-nowrap">
                    ${data.revenue}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-4">
            {revenueData.map((d, i) => (
              <span key={i}>{d.week}</span>
            ))}
          </div>
        </Card>

        <Card isDark={isDark}>
          <h3 className="text-lg font-bold mb-4">Plan Distribution</h3>
          <div className="space-y-6">
            {mockPlansData.map((plan, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{plan.name}</span>
                  <span className="font-bold">{plan.activeUsers} users</span>
                </div>
                <div
                  className={`h-3 rounded-full ${
                    isDark ? "bg-gray-700" : "bg-gray-200"
                  }`}
                >
                  <div
                    className="bg-linear-to-r from-blue-600 to-blue-400 h-full rounded-full"
                    style={{ width: `${(plan.activeUsers / 1000) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
