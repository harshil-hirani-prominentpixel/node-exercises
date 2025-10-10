import { Sequelize } from "sequelize";

let sequelize : Sequelize;

export const getSequelize = () : Sequelize => {
    if (!sequelize ) {
        sequelize = new Sequelize(
            process.env.DB_NAME as string,
            process.env.DB_USER as string,
            process.env.DB_PASSWORD as string,
            {
                host : process.env.DB_HOST,
                dialect : 'postgres',
                logging: false,
                pool : {
                    max : 5, min :0, idle : 10000
                },
            }
        );
    }
    return sequelize;
} 