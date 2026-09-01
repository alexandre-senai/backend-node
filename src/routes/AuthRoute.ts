import { Router } from "express";
import { AuthController } from "../controllers/AuthController";

const router = Router();
const authController = new AuthController();

router.get("/efetuarLogin", authController.login);

router.get("/teste", authController.teste);
router.get("/teste/:codigo", authController.testedois);


export default router;