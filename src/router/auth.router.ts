import { Router } from "express";
import { AuthController } from "../controller/auth.controller";
import { validate } from "../middlewares/validate.middleware";
import { userLoginSchema, userRegistrationSchema } from "../schemas/userSchemas";

const authRouter = Router();
authRouter.get("/login", AuthController.getLoginForm)
authRouter.post("/register", validate(userRegistrationSchema), AuthController.register);
authRouter.post("/login", validate(userLoginSchema), AuthController.login);

export default authRouter;