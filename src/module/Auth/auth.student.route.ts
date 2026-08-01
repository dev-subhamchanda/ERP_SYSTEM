import { Router } from "express";
import { loginStudent,registerStudent } from "./auth.student.controller.js";

const router: Router = Router();

router.post("/login", loginStudent);
router.post("/register", registerStudent);
export { router as StudentAuthRouter }; 

