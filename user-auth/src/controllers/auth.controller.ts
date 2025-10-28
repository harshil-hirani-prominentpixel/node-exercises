import { Request, Response } from "express";
import { getSequelize } from "../common/config/db";
import { IUser } from "../common/types/user.type";
import { registerUser, loginUser } from "../services/auth.service";
import { error, success } from "../common/utils/response";

const connectDB = async () => {
  const sequelize = getSequelize();
};

export const registerController = async (req: Request, res: Response) => {
  await connectDB();

  try {
    const body = req.body as Partial<IUser>;
    if (!body.name || !body.email || !body.password)
      return error(res, "Name, email, and password required");

    const user = await registerUser(body);
    return success(res, user);
  } catch (err) {
    return error(res, err instanceof Error ? err.message : "Unknown error");
  }
};

export const loginController = async (req: Request, res: Response) => {
  await connectDB();

  try {
    const body = req.body as Partial<IUser>;
    if (!body.email || !body.password)
      return error(res, "Email and password required");

    const user = await loginUser(body.email, body.password);
    return success(res, user);
  } catch (err) {
    return error(res, err instanceof Error ? err.message : "Unknown error");
  }
};