export declare const loginStudentService: (email: string, password: string) => Promise<{
    token: string;
    data: {
        id: number;
        email: string;
    };
}>;
export declare const registerStudentService: (email: string, password: string, fullName: string) => Promise<{
    message: string;
    student: void;
}>;
//# sourceMappingURL=auth.student.service.d.ts.map