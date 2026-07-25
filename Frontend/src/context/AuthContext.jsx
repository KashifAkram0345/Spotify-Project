import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { authService } from "../services/authService";
import { getApiError } from "../services/api";

const AuthContext = createContext(null);

const savedUser = () => {
  try {
    return JSON.parse(localStorage.getItem("spotify_user"));
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(savedUser);
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);

  const persist = (nextUser) => {
    setUser(nextUser);
    localStorage.setItem("spotify_user", JSON.stringify(nextUser));
  };

  const login = useCallback(async (payload) => {
    setLoading(true);
    setAuthError("");
    try {
      const { data } = await authService.login(payload);
      persist(data.user);
      return data.user;
    } catch (error) {
      const message = getApiError(error);
      setAuthError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setLoading(true);
    setAuthError("");
    try {
      const { data } = await authService.register(payload);
      persist(data.user);
      return data.user;
    } catch (error) {
      const message = getApiError(error);
      setAuthError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("spotify_user");
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, loading, authError, login, register, logout }), [user, loading, authError, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
