import { Request, Response, NextFunction } from 'express';
import { UserRole } from '../entity/user.entity';
import { sendErrorResponse } from '../utils/sendResponse';

export const userAccess = (req: Request, res: Response, next: NextFunction) => {
    const id = String(req.params.id)
    if (!req.user) {
            return sendErrorResponse(res, 403, 'Forbidden');
        }
    if (req.user.id === id || req.user.role === UserRole.ADMIN) {
        return next()
    }
    return sendErrorResponse(res, 403, "Forbidden");
}