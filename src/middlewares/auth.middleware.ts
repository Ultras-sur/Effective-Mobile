import { Request, Response, NextFunction } from 'express';
import { sendErrorResponse } from '../utils/sendResponse'
import { verify } from 'jsonwebtoken';
import { UserRole } from '../entity/user.entity';
import "dotenv/config";


interface Decode {
    user: {
        id: string;
        email: string;
        role: UserRole
    };
};

export default async (req: Request, res: Response, next: NextFunction) => {
    if (!req.headers.authorization) {
        return sendErrorResponse(res, 403, 'Forbidden');
    }
    const token = req.headers.authorization.split(' ')[1] || req.headers.authorization;
    try {
        // @ts-ignore
        const decoded = <Decode>verify(token, process.env.JWT_SECRET);
        req.user = decoded.user;
        next();
    } catch (e) {
        return sendErrorResponse(res, 403, 'Forbidden', e);
    }
}