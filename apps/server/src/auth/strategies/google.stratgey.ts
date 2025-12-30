import { Inject, Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy, VerifyCallback } from "passport-google-oauth20";
import googleOauthConfig from "../config/google-oauth.config";
import type { ConfigType } from "@nestjs/config";
import { UserService } from "@/user/user.service";
import { ProvidersEnum } from "@repo/shared-types/auth";

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
    constructor(
        @Inject(googleOauthConfig.KEY) googleConfig: ConfigType<typeof googleOauthConfig>,
        private readonly userService: UserService,
    ) {
        super({
            clientID: googleConfig.clientId,
            clientSecret: googleConfig.clientSecret,
            callbackURL: googleConfig.callbackURL,
            scope: ['email', 'profile'],
        });
    }

    async validate(accessToken: string, refreshToken: string, profile: any, done: VerifyCallback) {
        console.log("TEMP: ", accessToken, refreshToken, done);
        console.log("USER PROFILE DATA", profile);

        try {
            const user = await this.userService.findOne(undefined, profile.emails[0].value);
            done(null, user)
        } catch (error) {
            const newUser = await this.userService.create({
                email: profile.emails[0].value as string,
                first_name: profile.name.givenName as string,
                last_name: profile.name.familyName as string,
                provider: ProvidersEnum.GOOGLE,
            });

            done(null, newUser)
        }

    }
}