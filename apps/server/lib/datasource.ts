import { DataSourceOptions } from "typeorm";

// export const dataSourceOptions: DataSourceOptions = {
//     type: 'postgres',
//     host: process.env.DB_HOST!,
//     port: parseInt(process.env.DB_PORT!),
//     username: process.env.DB_USERNAME!,
//     password: process.env.DB_PASSWORD!,
//     database: process.env.DB_NAME!,
//     entities: [],
//     synchronize: true,
// }


export const dataSourceOptions: DataSourceOptions = {
    type: 'postgres',
    host: "localhost",
    port: 5432,
    username: "Amr",
    password: "password",
    database: "nest2",
    entities: [],
}