import {Router} from "express"
import AuthController from "../controller/AuthController.js";
import AuthMiddleware from "../middleware/AuthMiddleware.js";
import ChatGroupController from "../controller/ChatGroupController.js";


const router = Router();

router.post("/auth/login", AuthController.login);
router.get("/chat-group",AuthMiddleware, ChatGroupController.getAllGroups);
router.get("/chat-group/:id",AuthMiddleware, ChatGroupController.getGroupById);
router.delete("/chat-group/:id",AuthMiddleware, ChatGroupController.deleteGroup);
router.put("/chat-group/:id",AuthMiddleware, ChatGroupController.updateGroup);
router.post("/chat-group",AuthMiddleware, ChatGroupController.createGroup);

// New route to get group by ID



export default router;