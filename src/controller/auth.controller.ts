import { Request, Response } from 'express';
import { userRepository } from '../repository';
import { sendErrorResponse, sendSuccessResponse } from '../utils/sendResponse';
import { hash, compare } from 'bcrypt';
import { ActivityStatus } from '../entity/user.entity';
import { sign } from 'jsonwebtoken';
import "dotenv/config";

export class AuthController {

    static async getLoginForm(req: Request, res: Response) {
        return res.status(200).json({ message: 'get login form' });
    }

    static async register(req: Request, res: Response) {
        const { email, password, firstName, lastName, patronymic, date_of_birth } = req.body;
        try {
            let user = await userRepository.findOneByEmail(email);
            if (user) {
                return sendErrorResponse(res, 422, `User with email ${email} is already exists.`);
            }
            const hashedPassword = await hash(password, 10);
            user = await userRepository.createUser({
                email,
                hashedPassword,
                firstName,
                lastName,
                patronymic,
                date_of_birth
            })
            return sendSuccessResponse(res, 201, {
                user: {
                    id: user.id,
                    name: `${user.firstName} ${user.lastName} ${user.patronymic}`,
                    email: user.email,
                }
            }, 'User created successfully');
        } catch (e) {
            console.error(e);
            return sendErrorResponse(res, 500, 'Could not perform operation at this time, kindly try again later.', e)
        }
    }

    static async login(req: Request, res: Response) {
        const { email, password } = req.body;
        try {
            const user = await userRepository.findOneByEmail(email);
            if (!user) {
                return sendErrorResponse(res, 401, 'Wrong credentials');
            }
            const passwordIsMatch = await compare(password, user.hashedPassword);
            if (!passwordIsMatch) {
                return sendErrorResponse(res, 401, 'Wrong credentials');
            }
            if (user.activityStatus !== ActivityStatus.ACTIVE) {
                return sendErrorResponse(res, 403, 'This accaunt is not active, contact admin.');
            }
            const payload = {
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role
                }
            }
            //@ts-ignore
            const accesToken = sign(payload, process.env.JWT_SECRET, {expiresIn: '15m'});
            return sendSuccessResponse(res, 200, {
                accesToken,
                user: {
                    name: `${user.firstName} ${user.lastName} ${user.patronymic}`,
                    id: user.id,
                    email: user.email,
                },
            }, 'Login successfully');

        } catch (e) {
            return res.status(500).json({ message: 'Server error'});
        }
    }
}

