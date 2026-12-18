const ADMIN_SESSION_KEY = 'quickship-admin-authenticated';

const configuredUsername = import.meta.env.VITE_ADMIN_USERNAME?.trim() ?? '';
const configuredPassword = import.meta.env.VITE_ADMIN_PASSWORD ?? '';

export function isAdminCredentialsConfigured() {
  return Boolean(configuredUsername && configuredPassword);
}

export function authenticateAdmin(username: string, password: string) {
  if (!isAdminCredentialsConfigured()) return false;
  if (
    username.trim().toLowerCase() !== configuredUsername.toLowerCase() ||
    password !== configuredPassword
  ) {
    return false;
  }

  try {
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'authenticated');
    return true;
  } catch {
    return false;
  }
}

export function isAdminAuthenticated() {
  if (!isAdminCredentialsConfigured()) return false;

  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'authenticated';
  } catch {
    return false;
  }
}

export function logoutAdmin() {
  try {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch {
    // The app still navigates away from protected views if session storage is unavailable.
  }
}
