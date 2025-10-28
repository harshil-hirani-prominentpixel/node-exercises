import bcrypt from "bcryptjs";
import { IUser } from "../common/types/user.type";
import { createUser, getUserByEmail } from "./user.services";

export const registerUser = async (data: Partial<IUser>) => {
  const existing = await getUserByEmail(data.email!);
  if (existing) throw new Error("Email already registered");

  const hashedPassword = await bcrypt.hash(data.password!, 10);
  const newUser = await createUser({
    name: data.name!,
    email: data.email!,
    password: hashedPassword,
    isActive: true,
    isAdmin: false,
  });

  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    isActive: newUser.isActive,
    isAdmin: newUser.isAdmin,
    createdAt: newUser.createdAt,
  };
};

export const loginUser = async (email: string, password: string) => {
  console.log(email, password );
  const user = await getUserByEmail(email);
  if (!user) throw new Error("Invalid email or password");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid email or password");

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    isActive: user.isActive,
    isAdmin: user.isAdmin,
  };
};