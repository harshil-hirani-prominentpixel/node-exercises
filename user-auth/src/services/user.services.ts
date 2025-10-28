import { User } from "../../src/common/models/user.model";
import { IUser } from "../../src/common/types/user.type";

export const createUser = async (
  data: Omit<IUser, "id" | "createdAt" | "updatedAt">
): Promise<IUser> => {
  return await User.create(data);
};

export const getAllUsers = async (): Promise<User[]> => {
  return await User.findAll({ attributes: { exclude: ["password"] } });
};

export const getUserById = async (id: string): Promise<User | null> => {
  return await User.findByPk(id, { attributes: { exclude: ["password"] } });
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  return await User.findOne({ where: { email } });
};
    
export const updateUser = async (
  id: string,
  data: Partial<IUser>
): Promise<User | null> => {
  const user = await User.findByPk(id);
  if (!user) return null;
  await user.update(data);
  return user;
};

export const deleteUser = async (id: string): Promise<boolean> => {
  const user = await User.findByPk(id);
  if (!user) return false;
  await user.destroy();
  return true;
};