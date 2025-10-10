import { message } from './../../node_modules/aws-sdk/clients/customerprofiles.d';
import { APIGatewayEvent, APIGatewayProxyResult } from "aws-lambda";
import { success, error } from '../../src/common/utils/response';
import { getSequelize } from "../common/config/db";
import { IUser } from "../common/types/user.type";
import { getAllUsers } from '../services/user.services';

const connectDB = async() => {
    const sequelize = getSequelize();
    await sequelize.authenticate();
    await sequelize.sync();
};

export const createUserHandler = async ( event : APIGatewayEvent) : Promise<APIGatewayProxyResult> => {
    if (!event.body) return error('Missing body', 400);
    await connectDB();

    try { 
        const body = JSON.parse(event.body) as Partial<IUser>;
        if ( !body.name || !body.email || !body.password ) return error('Name, email, password required', 400);

        const user = await createUser({
            name : body.name,
            email : body.email,
            password : body.password,
            isActive : body.isActive ??  true,
            isAdmin : body.isAdmin ??  false,
        });

        return success({
            id : user.id,
            name : user.name,
            email : user.email,
            isActive : user.isActive,
            isAdmin : user.isAdmin,
            createdAt : user.createdAt,
        }, 201);
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        return error(message); 
    }
};

export const getUsersHandler  = async () : Promise<APIGatewayProxyResult> => {
    await connectDB();
    try{
        const users = await getAllUsers();
        return success(users);
    } catch (err) {
        return error(err instanceof Error ? err.message : 'Unknown error');
    }
};

export const getUserByIdHandler = async ( event : APIGatewayEvent) : Promise<APIGatewayProxyResult> => {
    await connectDB();

    const id = event.pathParameters?.id;
    if (!id) return error('Missing user ID', 400);

    try {
        const user = await getUserById(id);
        if ( !user ) return error('User not found', 404);
        return success(user);
    } catch(err) {
        return error(err instanceof Error ? err.message : 'Unknown error');
    }
};

export const updateUserHandler = async ( event : APIGatewayEvent) : Promise<APIGatewayProxyResult> => {
    await connectDB();
    const id  = event.pathParameters?.id;
    if (!id) return error('Missing user ID', 400);
    if (!event.body) return error('Missing body', 400);

    try {
        const body = JSON.parse(event.body) as Partial<IUser>;
        const user =  await updateUser(id, body);
        if(!user) return error('User not found', 404);
        return success(user);
    } catch(err) {
        return error(err instanceof Error ? err.message : 'Unknown error');
    }
};

export const deleteUserHandler = async( event : APIGatewayEvent) : Promise<APIGatewayProxyResult> => {
    await connectDB();
    const id = event.pathParameters?.id;
    if (!id) return error('Missing user ID', 400);

    try{
        const deleted = await deleteUser(id);
        if (!deleted) return error('User not found', 404);
        return success({ message : 'User deleted Successfully' });
    } catch(err) {
        return error(err instanceof Error ? err.message : 'Unknown error' );
    }
};