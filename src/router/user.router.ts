import { Router } from "express";
import { UserController } from "../controller/user.controller";
import isAuthenticate from "../middlewares/auth.middleware";
import { checkRole } from "../middlewares/role.middleware";
import { UserRole } from "../entity/user.entity";
import { userAccess } from "../middlewares/user_access.middleware";
import { userIdSchema } from "../schemas/userSchemas";
import { validate } from "../middlewares/validate.middleware";

const userRouter = Router();
userRouter.get("/", isAuthenticate, checkRole([UserRole.ADMIN]), UserController.all);
userRouter.get("/:id", validate(userIdSchema), isAuthenticate, userAccess, UserController.findOne);
userRouter.post("/", isAuthenticate, checkRole([UserRole.ADMIN]), UserController.create);
userRouter.put("/:id", validate(userIdSchema), isAuthenticate, userAccess, UserController.update); 
userRouter.delete("/:id", validate(userIdSchema), isAuthenticate, checkRole([UserRole.ADMIN]), UserController.delete);

export default userRouter;