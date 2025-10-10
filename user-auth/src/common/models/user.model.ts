import { DataTypes, Model, Optional } from 'sequelize';
import { getSequelize } from '../config/db';

import { IUser } from '../types/user.type';

const sequelize = getSequelize();

interface IUserCreationAttributes extends Optional<IUser, 'id' | 'createdAt' | 'updatedAt'> {}

export class User extends Model<IUser, IUserCreationAttributes> implements IUser {
    public id!: number;
    public name!: string;
    public email!: string;
    public password!: string;
    public isActive!: boolean;
    public isAdmin!: boolean; 
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

User.init(
    {
        id : {
            type : DataTypes.INTEGER,
            autoIncrement : true,
            primaryKey : true,
        },
        name : {
            type : DataTypes.STRING,
            allowNull : false
        },
        email : {
            type : DataTypes.STRING,
            allowNull : false,
            unique : true
        },
        password : {
            type : DataTypes.STRING,
            allowNull : false
        },
        isActive : {
            type : DataTypes.BOOLEAN,
            defaultValue : true
        },
        isAdmin : {
            type : DataTypes.BOOLEAN,
            defaultValue : false
        },
        createdAt : {
            type : DataTypes.DATE,
            defaultValue : DataTypes.NOW
        },
        updatedAt : {
            type : DataTypes.DATE,
            defaultValue : DataTypes.NOW
        },
    },
    {
        sequelize,
        modelName : 'User',
        tableName : 'Users',
        timestamps : true,
    }
);

