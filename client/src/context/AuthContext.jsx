import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  const refreshUser = useCallback(async () => {
    try {
      const response = await api.get("/auth/me");
      setUser(response.data.data.user);
      setAuthError("");
    } catch (error) {
      if (error.response?.status === 401) {
        setUser(null);
        setAuthError("");
      } else {
        setAuthError(
          error.response?.data?.message ||
            "Unable to connect to the authentication service."
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = useCallback(async ({ email, password }) => {
    setAuthError("");
    try {
      const response = await api.post("/auth/login", { email, password });
      setUser(response.data.data.user);
      return response.data;
    } catch (error) {
      setAuthError(
        error.response?.data?.message || "Unable to sign in. Please try again."
      );
      throw error;
    }
  }, []);

  const register = useCallback(async (registration) => {
    setAuthError("");
    try {
      const response = await api.post("/auth/register", registration);
      return response.data;
    } catch (error) {
      const validationMessage = Array.isArray(error.response?.data?.details)
        ? error.response.data.details
            .map((detail) => detail.message)
            .filter(Boolean)
            .join(" ")
        : "";
      setAuthError(
        validationMessage ||
          error.response?.data?.message ||
          "Unable to create your account. Please try again."
      );
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    await api.post("/auth/logout");
    setUser(null);
    setAuthError("");
  }, []);

  const verifyEmail = useCallback(async (token) => {
    const response = await api.post("/auth/verify-email", { token });
    return response.data;
  }, []);

  const resendVerification = useCallback(async (email) => {
    const response = await api.post("/auth/resend-verification", { email });
    return response.data;
  }, []);

  const forgotPassword = useCallback(async (email) => {
    const response = await api.post("/auth/forgot-password", { email });
    return response.data;
  }, []);

  const resetPassword = useCallback(async ({ token, password }) => {
    const response = await api.post("/auth/reset-password", {
      token,
      password,
    });
    return response.data;
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      authError,
      clearAuthError: () => setAuthError(""),
      refreshUser,
      login,
      register,
      logout,
      verifyEmail,
      resendVerification,
      forgotPassword,
      resetPassword,
    }),
    [
      user,
      loading,
      authError,
      refreshUser,
      login,
      register,
      logout,
      verifyEmail,
      resendVerification,
      forgotPassword,
      resetPassword,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
