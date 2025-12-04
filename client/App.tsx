import React, { createContext, useState, useEffect } from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";

import { Layout } from "./components/Layout";
import { Login } from "./pages/Login";
import { HealthInfo } from "./pages/HealthInfo";
import { PatientDashboard } from "./pages/patient/Dashboard";
import { ProviderDashboard } from "./pages/provider/Dashboard";
import { User, UserRole } from "./types";
import Register from "./pages/Register";

// ==========================================
// AUTH CONTEXT TYPES
// ==========================================
interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  login: async () => false,
  logout: () => { },
});

// ==========================================
// MAIN APP COMPONENT
// ==========================================
const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Load session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
  }, []);

  // LOGIN FUNCTION (REAL BACKEND)
  const login = async (email: string, password: string) => {
    try {
      const res = await axios.post("http://localhost:4000/api/auth/login", {
        email,
        password,
      });

      const { token, user } = res.data;

      setUser(user);
      setToken(token);

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);

      return true;
    } catch (err) {
      console.error("Login error:", err);
      return false;
    }
  };

  // LOGOUT FUNCTION
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  // PROTECTED ROUTE WRAPPER
  const ProtectedRoute = ({
    children,
    allowedRole,
  }: {
    children: React.ReactNode;
    allowedRole?: UserRole;
  }) => {
    if (!user) return <Navigate to="/login" replace />;

    if (allowedRole && user.role !== allowedRole)
      return <Navigate to="/" replace />;

    return children;
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/health-info" replace />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/health-info" element={<HealthInfo />} />

            {/* PATIENT DASHBOARD */}
            <Route
              path="/patient/dashboard"
              element={
                <ProtectedRoute allowedRole={UserRole.PATIENT}>
                  <PatientDashboard />
                </ProtectedRoute>
              }
            />

            {/* DOCTOR DASHBOARD */}
            <Route
              path="/provider/dashboard"
              element={
                <ProtectedRoute allowedRole={UserRole.DOCTOR}>
                  <ProviderDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Layout>
      </HashRouter>
    </AuthContext.Provider>
  );
};

export default App;
