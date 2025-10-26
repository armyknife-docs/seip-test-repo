export function validateUsername(username: string): boolean {
  if (!username || username.length < 3) return false;
  if (username.length > 20) return false;
  return /^[a-zA-Z0-9_-]+$/.test(username);
}

export function validatePassword(password: string): boolean {
  if (!password || password.length < 8) return false;
  return true;
}
