const USER_KEY = "pf-user";

export type User = {
  email: string;
  name?: string;
};

export function getUser(): User | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function setUser(user: User | null) {
  if (!user) {
    localStorage.removeItem(USER_KEY);
    return;
  }
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/** Demo rule from Figma: at least one lowercase, one uppercase, one number */
export function isValidPassword(password: string) {
  return /[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password);
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
