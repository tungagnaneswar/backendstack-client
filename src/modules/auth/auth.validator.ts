import { LoginDto } from "./auth.dto";

export function validateLogin(data: Partial<LoginDto>): { error?: string; valid: boolean } {
  if (!data.email || !data.password) {
    return { error: "Email and password are required.", valid: false };
  }
  return { valid: true };
}
