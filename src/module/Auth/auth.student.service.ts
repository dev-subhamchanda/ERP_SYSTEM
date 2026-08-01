// services/student.service.ts

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { PrismaClient } from "../../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

type StudentPrismaClient = PrismaClient & {
  student: {
    findUnique: (args: { where: { email: string } }) => Promise<{
      id: string;
      email: string;
      password: string;
    } | null>;
    create: (args: {
      data: {
        fullName: string;
        email: string;
        password: string;
      };
    }) => Promise<{
      id: string;
      fullName: string;
      email: string;
      password: string;
    }>;
  };
};

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: 2,
});

const prisma = new PrismaClient({adapter}) as StudentPrismaClient;
// LOGIN STUDENT SERVICE
export const loginStudentService = async (
  email: string,
  password: string
) => {
  try {
    const user = await prisma.student.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "15m",
      }
    );

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
      },
    };

  } catch (error) {
    console.error("Student login service error:", error);
    throw error;
  }
};


// REGISTER STUDENT SERVICE
export const registerStudentService = async (
  email: string,
  password:string,
  fullName:string

) =>{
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
  } catch (error:any) {
    throw new Error("Error registering student: " + error.message);
  }
}