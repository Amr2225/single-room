import { Inject, Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy, VerifyCallback } from "passport-google-oauth20";
import googleOauthConfig from "../config/google-oauth.config";
import type { ConfigType } from "@nestjs/config";

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
    constructor(
        @Inject(googleOauthConfig.KEY) googleConfig: ConfigType<typeof googleOauthConfig>,
    ) {
        super({
            clientID: googleConfig.clientId,
            clientSecret: googleConfig.clientSecret,
            callbackURL: googleConfig.callbackURL,
            scope: ['email', 'profile'],
        });
    }

    validate(accessToken: string, refreshToken: string, profile: any, done: VerifyCallback) {
        console.log("TEMP: ", accessToken, refreshToken, done);
        console.log("USER PROFILE DATA", profile);
        // return {
        //     accessToken,
        //     refreshToken,
        //     profile,
        // };
    }
}