import { createContext, useContext, useEffect, useReducer } from "react";

import API from "../api/axios";
import authReducer from "../reducers/authReducer";

export const AuthContext = createContext(null);

export const AuthDispatchContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, dispatch] = useReducer(authReducer, null);

  useEffect(() => {
    dispatch({
      type: "GET_CACHED_USER",
    });

    getProfile();
  }, []);

  // =====================
  // LOGIN
  // =====================

  async function login(data) {
    const res = await API.post("/login", data);

    localStorage.setItem("token", res.data.token);

    dispatch({
      type: "LOGIN",
      payload: res.data.user,
    });

    return res.data;
  }

  // =====================
  // REGISTER
  // =====================

  async function register(data) {
    const res = await API.post("/register", data);

    localStorage.setItem("token", res.data.token);

    dispatch({
      type: "REGISTER",
      payload: res.data.user,
    });

    return res.data;
  }

  // =====================
  // PROFILE
  // =====================

  async function getProfile() {
    try {
      const token = localStorage.getItem("token");

      if (!token) return;

      const res = await API.get("/profile");

      dispatch({
        type: "PROFILE_UPDATED",
        payload: res.data.user,
      });
    } catch (error) {
      console.log(error);
    }
  }

  // =====================
  // LOGOUT
  // =====================

  async function logout() {
    try {
      await API.post("/logout");
    } catch (error) {}

    dispatch({
      type: "LOGOUT",
    });
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        getProfile,
        isAuthenticated: !!localStorage.getItem("token"),
      }}>
      <AuthDispatchContext.Provider value={dispatch}>
        {children}
      </AuthDispatchContext.Provider>
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export function useAuthDispatch() {
  return useContext(AuthDispatchContext);
}
