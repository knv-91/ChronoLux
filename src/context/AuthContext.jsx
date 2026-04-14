import { createContext, useContext } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  // LOGIN
  const login = async (email, password) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      return { success: true };

    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.msg || "Login failed"
      };
    }
  };

  // REGISTER
  const register = async (name, email, password, mobile) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
          mobile
        }
      );

      console.log(res.data);

      const userData = res.data.user || res.data

      localStorage.setItem("user", JSON.stringify(userData));

      return res.data.success;

    } catch (err) {
      console.log(err);
      return false;
    }
  };

  return (
    <AuthContext.Provider value={{ login, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);