import { betterAuth } from "better-auth"
import { typeormAdapter } from "@hedystia/better-auth-typeorm"
import { DataSource } from "typeorm"
import { dataSourceOptions } from "./datasource"

const createAuth = (dataSource: DataSource) => {
    return betterAuth({
        database: typeormAdapter(dataSource),
        emailAndPassword: {
            enabled: true,
            autoSignIn: true,
        },
        baseURL: process.env.BASE_URL!,
        socialProviders: {
            google: {
                clientId: process.env.GOOGLE_CLIENT_ID!,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            }
        }
    })
}


// For CLI use
export const auth = createAuth(new DataSource(dataSourceOptions));

export default createAuth;