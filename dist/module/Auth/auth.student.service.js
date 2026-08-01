// services/student.service.ts
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { PrismaClient } from "../../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
const adapter = new PrismaMariaDb({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    connectionLimit: 2,
});
const prisma = new PrismaClient({ adapter });
// LOGIN STUDENT SERVICE
export const loginStudentService = async (email, password) => {
    try {
        const user = await prisma.student.findUnique({
            where: {
                email,
            },
        });
        if (!user) {
            throw new Error("Invalid credentials");
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error("Invalid credentials");
        }
        const token = jwt.sign({
            id: user.id,
            email: user.email,
        }, process.env.JWT_SECRET, {
            expiresIn: "15m",
        });
        return {
            token,
            user: {
                id: user.id,
                email: user.email,
            },
        };
    }
    catch (error) {
        console.error("Student login service error:", error);
        throw error;
    }
};
// REGISTER STUDENT SERVICE
export const registerStudentService = async (email, password, fullName) => {
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newStudent = await prisma.student.create({
            data: {
                fullName,
                email,
                password: hashedPassword,
            },
        });
        return { message: "Student registered successfully", student: newStudent };
    }
    catch (error) {
        throw new Error("Error registering student: " + error.message);
    }
};
//# sourceMappingURL=auth.student.service.js.map