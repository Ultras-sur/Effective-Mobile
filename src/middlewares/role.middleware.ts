import { Request, Response, NextFunction } from 'express';
import { sendErrorResponse } from '../utils/sendResponse'
import { UserRole } from '../entity/user.entity';

export const checkRole = (roles: UserRole[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return sendErrorResponse(res, 403, 'Forbidden');
        }
        if (roles.includes(req.user.role)) {
            return next();
        }
        return sendErrorResponse(res, 403, 'Forbidden');
    }
}
