import type { PartialKeys } from "@tanstack/react-table";

export interface UserDto {
  id: string | null | undefined;
  email: string;
  password: string;
  name: string;
  role: string | null | undefined;
  gender: string;
}
export type UserLoginDto = Partial<Pick<UserDto, "email" | "password">>;
