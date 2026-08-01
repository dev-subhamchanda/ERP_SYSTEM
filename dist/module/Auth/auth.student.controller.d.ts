import type { Request, Response } from "express";
declare const loginStudent: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const registerStudent: (req: Request, res: Response) => Promise<void>;
export { loginStudent, registerStudent };
//# sourceMappingURL=auth.student.controller.d.ts.map