import express, { Request, Response, NextFunction } from 'express';
import {
  createUserHandler,
  getUsersHandler,
  getUserByIdHandler,
  updateUserHandler,
  deleteUserHandler,
} from "./src/services/user.services";

import serverless from 'serverless-http';  // Using Serverless

const app = express();

export const createUser = createUserHandler;
export const getUsers = getUsersHandler;
export const getUserById = getUserByIdHandler;
export const updateUser = updateUserHandler;
export const deleteUser = deleteUserHandler;

exports.handler = serverless(app);
