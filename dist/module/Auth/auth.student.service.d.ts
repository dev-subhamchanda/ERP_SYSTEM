export declare const loginStudentService: (email: string, password: string) => Promise<{
    token: string;
    user: {
        id: string;
        email: string;
    };
}>;
export declare const registerStudentService: (email: string, password: string, fullName: string) => Promise<{
    message: string;
    student: {
        id: string;
        fullName: string;
        email: string;
        password: string;
    };
}>;
//# sourceMappingURL=auth.student.service.d.ts.map