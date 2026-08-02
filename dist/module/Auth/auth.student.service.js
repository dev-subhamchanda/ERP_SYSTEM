// services/student.service.ts
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { PrismaClient } from "../../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import dotenv from "dotenv";
dotenv.config();
const adapter = new PrismaMariaDb({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    connectionLimit: 10,
});
const prisma = new PrismaClient({ adapter });
await prisma.$connect().then(() => {
    console.log("Connected to the database");
}).catch((error) => {
    console.error("Error connecting to the database:", error);
    process.exit(1);
});
// LOGIN STUDENT SERVICE
export const loginStudentService = async (email, password) => {
    try {
        const user = await prisma.user.findUnique({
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
            data: {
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
        console.log("Registering student with email:", email, "and fullName:", fullName, typeof (fullName));
        const hashedPassword = await bcrypt.hash(password, 10);
        // console.log("Hashed password:", hashedPassword);
        const newStudent = await prisma.user.create({
            data: {
                id: Math.floor(Math.random() * 1000000), // Generate a random ID
                fullName,
                email,
                password: hashedPassword,
            },
        }).then(() => {
            console.log("Student registration process completed for email:", email);
        });
        return { message: "Student registered successfully", student: newStudent };
    }
    catch (error) {
        console.error("Error registering student:", error);
        throw new Error("Error registering student: " + error.message);
    }
};
//# sourceMappingURL=auth.student.service.js.map