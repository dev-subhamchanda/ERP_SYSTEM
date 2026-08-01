import { loginStudentService, registerStudentService } from "./auth.student.service.js";
// LOGIN THE STUDENT
const loginStudent = async (req, res) => {
    const { email, password } = req.body;
    try {
        const token = await loginStudentService(email, password);
        res.cookie("token", token, {
            httpOnly: true,
            secure: true, // HTTPS only
            sameSite: "strict",
            maxAge: 15 * 60 * 1000,
        });
        return res.status(200).json({
            message: "Login successful",
        });
    }
    catch (error) {
        res.status(401).json({ message: "Invalid credentials" });
    }
};
//REGISTER THE STUDENT
const registerStudent = async (req, res) => {
    const { email, password, fullName } = req.body;
    try {
        console.log("Registering student with email:", email, "and fullName:", fullName);
        const createStudent = await registerStudentService(email, password, fullName);
        res.status(201).json({
            message: "Student registered successfully",
            student: createStudent,
        });
    }
    catch (error) {
        res.status(500).json({ message: "Error registering student" });
    }
};
export { loginStudent, registerStudent };
//# sourceMappingURL=auth.student.controller.js.map