import {Router} from "express"
import AuthController from "../controller/AuthController.js";



const router = Router();

router.use("/auth/login", AuthController.login);

export default router;