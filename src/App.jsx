import React, { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { useTheme } from "./hooks/useTheme";
import { useAuth } from "./hooks/useAuth";
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import LoginPage from "./pages/auth/LoginPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import UsersPage from "./pages/users/UsersPage";
import PlansPage from "./pages/plans/PlansPage";
import TransactionsPage from "./pages/transactions/TransactionsPage";
import SettingsPage from "./pages/settings/SettingsPage";

const AppContent = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const { isDark } = useTheme();
  const { isAuth, login } = useAuth();

  const handleLogin = (email, password) => {
    if (email && password) {
      login(email, password);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage isDark={isDark} />;
      case "users":
        return <UsersPage isDark={isDark} />;
      case "plans":
        return <PlansPage isDark={isDark} />;
      case "transactions":
        return <TransactionsPage isDark={isDark} />;
      case "settings":
        return <SettingsPage isDark={isDark} />;
      default:
        return <DashboardPage isDark={isDark} />;
    }
  };

  if (!isAuth) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div
      className={`${
        isDark ? "dark bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
      style={{ minHeight: "100vh" }}
    >
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <div className="lg:ml-64">
        <Navbar
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          isDark={isDark}
        />
        <main className="p-4 md:p-6">{renderPage()}</main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
