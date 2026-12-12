const REMEMBERED_USER_KEY = "tm_remembered_user";
const AUTH_SESSION_KEY = "tm_auth_session";

function encodeBase64Url(obj) {
  const jsonStr = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(jsonStr);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function generateSimulatedJwt(username) {
  const nowSec = Math.floor(Date.now() / 1000);
  const header = { alg: "HS256", typ: "JWT" };
  const payload = {
    sub: username.trim().toLowerCase(),
    username: username.trim(),
    role: "user",
    iat: nowSec,
    exp: nowSec + 60 * 60 * 24, // 24 hours
  };

  const encodedHeader = encodeBase64Url(header);
  const encodedPayload = encodeBase64Url(payload);
  const signature = encodeBase64Url({
    sig: `sim_${username.trim()}_${nowSec}`,
  });

  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

export function decodeSimulatedJwt(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "="
    );
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const jsonStr = new TextDecoder().decode(bytes);
    return JSON.parse(jsonStr);
  } catch {
    return null;
  }
}

export function evaluatePasswordStrength(password = "") {
  if (!password) {
    return {
      score: 0,
      label: "None",
      level: "none",
      hint: "Enter a password to check strength",
    };
  }

  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 2) {
    return {
      score,
      label: "Weak",
      level: "weak",
      hint: "Use 8+ chars with uppercase, numbers, and symbols",
    };
  }

  if (score <= 3) {
    return {
      score,
      label: "Medium",
      level: "medium",
      hint: "Add uppercase letters, numbers, or a symbol for Strong",
    };
  }

  return {
    score,
    label: "Strong",
    level: "strong",
    hint: "Great! Strong password",
  };
}

export function loadRememberedUsername() {
  try {
    return localStorage.getItem(REMEMBERED_USER_KEY) || "";
  } catch {
    return "";
  }
}

export function saveRememberedUsername(username, remember) {
  try {
    if (remember && username.trim()) {
      localStorage.setItem(REMEMBERED_USER_KEY, username.trim());
    } else {
      localStorage.removeItem(REMEMBERED_USER_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function loadStoredSession() {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const decoded = decodeSimulatedJwt(parsed?.token);
    const nowSec = Math.floor(Date.now() / 1000);
    if (!decoded || (decoded.exp && decoded.exp < nowSec)) {
      localStorage.removeItem(AUTH_SESSION_KEY);
      return null;
    }
    return {
      username: parsed.username || decoded.username,
      token: parsed.token,
      payload: decoded,
    };
  } catch {
    return null;
  }
}

export function saveStoredSession(session) {
  try {
    if (session) {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(AUTH_SESSION_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}