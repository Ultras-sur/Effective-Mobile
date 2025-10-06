import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

export enum ActivityStatus {
    ACTIVE = "active",
    INACTIVE = "inactive"
}

export enum UserRole {
    ADMIN = "admin",
    USER = "user"
}

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ nullable: false })
    firstName: string;

    @Column({ nullable: false })
    lastName: string;

    @Column({ nullable: false })
    patronymic: string;

    @Column({ type: "date", nullable: false })
    date_of_birth: string;

    @Column({ unique: true, nullable: false })
    email: string;

    @Column({
        type: "enum",
        enum: ActivityStatus,
        default: ActivityStatus.ACTIVE
    })
    activityStatus: ActivityStatus

    @Column({
        type: "enum",
        enum: UserRole,
        default: UserRole.USER,
    })
    role: UserRole

    @Column()
    hashedPassword: string;
}

