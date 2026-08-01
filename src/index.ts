import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import { StudentAuthRouter } from "./module/Auth/auth.student.route.js";
const app = express();

app.use(cors());
app.use(express.json());
app.get('/', (_req: Request, res: Response) => {
       res.json({ message: "Welcome to the API" });
});
app.use("/auth/student", StudentAuthRouter);
app.listen(4500,()=>{
    console.log("Server is running on port 4500");
})