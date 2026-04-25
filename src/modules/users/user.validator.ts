import { CreateUserDto, UpdateUserDto } from "./user.dto";

export function validateCreateUser(data: Partial<CreateUserDto>): { error?: string; valid: boolean } {
  if (!data.email) {
    return { error: "Email is required", valid: false };
  }
  return { valid: true };
}

export function validateUpdateUser(data: Partial<UpdateUserDto>): { error?: string; valid: boolean } {
  if (!data.email && !data.name) {
    return { error: "At least one field is required to update", valid: false };
  }
  return { valid: true };
}
