import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

const LoginPage = ({ onLogin }) => {
  const { isDark } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) onLogin(email, password);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${
        isDark ? "bg-gray-900" : "bg-linear-to-br from-blue-50 to-blue-100"
      }`}
    >
      <Card isDark={isDark}>
        <div className="w-96 space-y-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-blue-600 mb-2">
              SaaS Admin
            </h1>
            <p className={isDark ? "text-gray-400" : "text-gray-600"}>
              Enterprise Dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input
                isDark={isDark}
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Input
                  isDark={isDark}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button variant="primary" className="w-full">
              Sign In
            </Button>
          </form>

          <div className="text-center">
            <p
              className={`text-sm ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Demo: Use any email & password
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;
