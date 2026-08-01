import { Router } from "express";
import { loginStudent, registerStudent } from "./auth.student.controller.js";
const router = Router();
router.post("/login", loginStudent);
router.post("/register", registerStudent);
export { router as StudentAuthRouter };
//# sourceMappingURL=auth.student.route.js.map