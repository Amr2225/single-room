import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";

// TODO: adjust the IUser interface
// import { IUser } from "@repo/shared-types";
import { Strategy } from "passport-local";
import { AuthService } from "../auth.service";

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy, 'local') {
    constructor(private readonly authService: AuthService) {
        super({
            usernameField: 'email',
            passwordField: 'password',
        });
    }

    async validate(email: string, password: string) {
        return await this.authService.validateUser({ email, password });
    }
}