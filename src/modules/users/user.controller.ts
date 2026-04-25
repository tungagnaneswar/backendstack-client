"use server";

import * as userService from "./user.service";
import { CreateUserDto, UpdateUserDto } from "./user.dto";

export async function createUserAction(dto: CreateUserDto) {
  try {
    const user = await userService.createUser(dto);
    return { data: user };
  } catch (err: unknown) {
    return { error: (err as Error).message };
  }
}

export async function updateUserAction(id: string, dto: UpdateUserDto) {
  try {
    const user = await userService.updateUser(id, dto);
    return { data: user };
  } catch (err: unknown) {
    return { error: (err as Error).message };
  }
}

export async function deleteUserAction(id: string) {
  try {
    await userService.deleteUser(id);
    return { success: true };
  } catch (err: unknown) {
    return { error: (err as Error).message };
  }
}
