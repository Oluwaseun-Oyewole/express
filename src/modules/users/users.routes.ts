import { registerController } from "../../config/routers/register-controller";
import { UserController } from "./users.controller";

export const userRouter = registerController(UserController);
