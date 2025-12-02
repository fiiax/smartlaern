export interface LoginPayload {
    username: string;
    password: string;
}

export interface LoginResponse {
    status: string;
    code: number;
    data: {
        access: string;
        refresh: string;
        role: string;
        permissions: string[];
        uid: string;
    };
    message: string;
}
