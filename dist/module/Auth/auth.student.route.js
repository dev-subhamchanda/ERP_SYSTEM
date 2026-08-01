import { Router } from "express";
import { loginStudent, registerStudent } from "./auth.student.controller.js";
const router = Router();
router.post("/login", loginStudent);
router.post("/register", registerStudent);
router.get("/test", (req, res) => {
    res.json({ message: "Test endpoint for student authentication" });
});
export { router as StudentAuthRouter };
//# sourceMappingURL=auth.student.route.js.map