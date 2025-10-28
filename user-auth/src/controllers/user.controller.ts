import { Request, Response } from "express";
import { getSequelize } from "../common/config/db";
import { IUser } from "../common/types/user.type";
import { error, success } from '../common/utils/response';
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "../services/user.services";

const connectDB = async () => {
  const sequelize = getSequelize();
};

export const createUserController = async (req: Request, res: Response) => {
  await connectDB();

  try {
    const body = req.body as Partial<IUser>;
    if (!body.name || !body.email || !body.password)
      return error(res, "Name, email, and password required");

    const user = await createUser({
      name: body.name,
      email: body.email,
      password: body.password,
      isActive: body.isActive ?? true,
      isAdmin: body.isAdmin ?? false,
    });

    return success(
      res,
      {
        id: user.id,
        name: user.name,
        email: user.email,
        isActive: user.isActive,
        isAdmin: user.isAdmin,
        createdAt: user.createdAt,
      }
    );
  } catch (err) {
    return error(res, err instanceof Error ? err.message : "Unknown error");
  }
};

export const getUsersController = async (_req: Request, res: Response) => {
  await connectDB();3
  try {
    const users = await getAllUsers();
    return success(res, users);
  } catch (err) {
    return error(res, err instanceof Error ? err.message : "Unknown error");
  }
};

export const getUserByIdController = async (req: Request, res: Response) => {
  await connectDB();

  const id = req.params.id;
  if (!id) return error(res, "Missing user ID");

  try {
    const user = await getUserById(id);
    if (!user) return error(res, "User not found");
    return success(res, user);
  } catch (err) {
    return error(res, err instanceof Error ? err.message : "Unknown error");
  }
};

export const updateUserController = async (req: Request, res: Response) => {
  await connectDB();

  const id = req.params.id;
  if (!id) return error(res, "Missing user ID");
  if (!req.body) return error(res, "Missing body");

  try {
    const body = req.body as Partial<IUser>;
    const user = await updateUser(id, body);
    if (!user) return error(res, "User not found");
    return success(res, user);
  } catch (err) {
    return error(res, err instanceof Error ? err.message : "Unknown error");
  }
};

export const deleteUserController = async (req: Request, res: Response) => {
  await connectDB();

  const id = req.params.id;
  if (!id) return error(res, "Missing user ID");

  try {
    const deleted = await deleteUser(id);
    if (!deleted) return error(res, "User not found");
    return success(res, { message: "User deleted successfully" });
  } catch (err) {
    return error(res, err instanceof Error ? err.message : "Unknown error");
  }
};
