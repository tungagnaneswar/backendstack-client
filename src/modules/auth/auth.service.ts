import bcrypt from "bcryptjs";
import { getUserForAuth, createUser } from "./auth.repository";
import { LoginDto, RegisterDto } from "./auth.dto";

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

export async function registerUser(dto: RegisterDto) {
  const existingUser = await getUserForAuth(dto.email);
  if (existingUser) {
    throw new Error("User with this email already exists.");
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(dto.password!, salt);

  const newUser = await createUser(dto.email, passwordHash, dto.name);
  return newUser;
}
