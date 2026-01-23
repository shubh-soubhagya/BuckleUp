import { createContext, useEffect, useState } from "react";
import { loginUser, registerUser } from "../api/auth.api";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  const login = async (data) => {
    const res = await loginUser(data);

    localStorage.setItem("token", res.data.data.token);
    localStorage.setItem(
      "user",
      JSON.stringify(res.data.data.user)
    );

    setUser(res.data.data.user);
  };

  const register = async (data) => {
    const res = await registerUser(data);

    localStorage.setItem("token", res.data.data.token);
    localStorage.setItem(
      "user",
      JSON.stringify(res.data.data.user)
    );

    setUser(res.data.data.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        role: user?.role,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
