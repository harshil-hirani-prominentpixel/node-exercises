import { Response } from "express";

export const success = (res: Response, data: unknown) => {
  return res.status(200).json({
    success: true,
    data,
  });
};

export const error = (res: Response, message: string) => {
  return res.status(500).json({
    success: false,
    message,
  });
};