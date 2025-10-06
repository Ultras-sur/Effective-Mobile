export class CreateUserDTO {
    readonly email: string;
    readonly hashedPassword: string;
    readonly firstName: string;
    readonly lastName: string;
    readonly patronymic: string;
    readonly date_of_birth: string;
}