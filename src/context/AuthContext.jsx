import { createContext, useContext, useState } from "react";
import {
  decodeSimulatedJwt,
  evaluatePasswordStrength,
  generateSimulatedJwt,
  loadRememberedUsername,
  loadStoredSession,
  saveRememberedUsername,
  saveStoredSession,
} from "../utils/authUtils";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const initialSession = loadStoredSession();
  const initialRemembered = loadRememberedUsername();

  const [user, setUser] = useState(
    initialSession
      ? { username: initialSession.username, payload: initialSession.payload }
      : null
  );
  const [token, setToken] = useState(initialSession?.token || "");
  const [rememberedUsername, setRememberedUsername] = useState(
    initialRemembered
  );

  const isAuthenticated = Boolean(user && token);

  const login = ({ username, password, rememberUser }) => {
    const trimmedUser = (username || "").trim();
    const trimmedPass = password || "";

    if (!trimmedUser) {
      return { ok: false, error: "Username is required." };
    }

    if (!trimmedPass) {
      return { ok: false, error: "Password is required." };
    }

    const strength = evaluatePasswordStrength(trimmedPass);
    if (strength.level === "weak") {
      return {
        ok: false,
        error:
          "Password is too weak. Please enter a Medium or Strong password (e.g., use at least 6–8 chars with letters & numbers).",
      };
    }

    const jwtToken = generateSimulatedJwt(trimmedUser);
    const decoded = decodeSimulatedJwt(jwtToken);

    const nextSession = {
      username: trimmedUser,
      token: jwtToken,
      payload: decoded,
    };

    saveStoredSession(nextSession);
    saveRememberedUsername(trimmedUser, Boolean(rememberUser));

    setUser({ username: trimmedUser, payload: decoded });
    setToken(jwtToken);
    setRememberedUsername(rememberUser ? trimmedUser : "");

    return { ok: true };
  };

  const logout = () => {
    saveStoredSession(null);
    setUser(null);
    setToken("");
  };

  const clearRememberedUser = () => {
    saveRememberedUsername("", false);
    setRememberedUsername("");
  };

  const value = {
    user,
    token,
    isAuthenticated,
    rememberedUsername,
    login,
    logout,
    clearRememberedUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}