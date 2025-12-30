import { ProvidersEnum, UserRoleEnum } from "@repo/shared-types/auth";
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";


@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true, type: 'varchar', length: 200 })
    email: string;

    @Column({ type: 'varchar', length: 255, select: false, nullable: true })
    password: string | null;

    @Column({ type: 'varchar', length: 6 })
    otp: string;

    @Column({ type: 'timestamp with time zone' })
    otp_expires_at: Date;

    @Column({ type: 'boolean', default: false })
    is_verified: boolean;

    @Column({ type: 'varchar', length: 255, select: false, nullable: true })
    refresh_token: string | null;

    @Column({
        type: "enum",
        enum: ProvidersEnum,
        default: ProvidersEnum.EMAIL,
    })
    provider: ProvidersEnum;

    @Column()
    first_name: string;

    @Column()
    last_name: string;

    @Column({
        type: "enum",
        enum: UserRoleEnum,
        default: UserRoleEnum.USER,
    })
    role: UserRoleEnum;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}
