import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    // Replace with API call: const response = await fetch('/api/login', {...})
    setUser({
      id: 1,
      name: "Admin User",
      email: email || "admin@example.com",
      avatar: "👤",
      role: "Administrator",
      joinDate: "2024-01-01",
    });
    setIsAuth(true);
    localStorage.setItem("auth", JSON.stringify({ email, isAuth: true }));
  };

  const logout = () => {
    setIsAuth(false);
    setUser(null);
    localStorage.removeItem("auth");
  };

  useEffect(() => {
    const savedAuth = localStorage.getItem("auth");
    if (savedAuth) {
      const { email } = JSON.parse(savedAuth);
      setUser({
        id: 1,
        name: "Admin User",
        email,
        avatar: "👤",
        role: "Administrator",
        joinDate: "2024-01-01",
      });
      setIsAuth(true);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ isAuth, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
