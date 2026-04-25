import bcrypt from "bcryptjs";
import { getUserForAuth } from "./auth.repository";
import { LoginDto } from "./auth.dto";

export async function authenticateUser(dto: LoginDto) {
  const user = await getUserForAuth(dto.email);
  if (!user) {
    throw new Error("Invalid credentials.");
  }

  const passwordMatch = await bcrypt.compare(dto.password!, user.password);
  if (!passwordMatch) {
    throw new Error("Invalid credentials.");
  }

  return user;
}
