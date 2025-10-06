import { z, ZodError } from 'zod';
import { Request, Response, NextFunction } from "express";
import { sendErrorResponse } from '../utils/sendResponse';

export const validate = (schema: z.ZodObject<any, any>) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
        await schema.parseAsync(req.body);
        return next();
    } catch (error) {
      if (error instanceof ZodError) {
       const errorMessages = error.issues.map((issue) => {
        return { path: issue.path[0], error: issue.message }
       });
        return sendErrorResponse(res, 400, 'Invalid data', errorMessages);
      } else {
        return sendErrorResponse(res, 500, 'Internal Server Error');
      }
    }
};