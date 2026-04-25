import * as userRepository from "./user.repository";
import { CreateUserDto, UpdateUserDto } from "./user.dto";
import { validateCreateUser, validateUpdateUser } from "./user.validator";

export async function getUser(id: string) {
  return await userRepository.getUserById(id);
}

export async function createUser(dto: CreateUserDto) {
  const validation = validateCreateUser(dto);
  if (!validation.valid) throw new Error(validation.error || "Validation failed");
  
  return await userRepository.createUser(dto);
}

export async function updateUser(id: string, dto: UpdateUserDto) {
  const validation = validateUpdateUser(dto);
  if (!validation.valid) throw new Error(validation.error || "Validation failed");

  return await userRepository.updateUser(id, dto);
}

export async function deleteUser(id: string) {
  return await userRepository.deleteUser(id);
}
