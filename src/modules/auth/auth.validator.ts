import { LoginDto, RegisterDto } from "./auth.dto";

export function validateLogin(data: Partial<LoginDto>): { error?: string; valid: boolean } {
  if (!data.email || !data.password) {
    return { error: "Email and password are required.", valid: false };
  }
  return { valid: true };
}

export function validateRegister(data: Partial<RegisterDto>): { error?: string; valid: boolean } {
  if (!data.name || !data.email || !data.password) {
    return { error: "Name, email, and password are required.", valid: false };
  }
  if (data.password.length < 6) {
    return { error: "Password must be at least 6 characters.", valid: false };
  }
  return { valid: true };
}
