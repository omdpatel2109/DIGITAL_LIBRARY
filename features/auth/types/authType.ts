export interface LoginCredentials {
    username: string;
    password: string;
}

// Response returned by DummyJSON /auth/login
export interface AuthResponse {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    image: string;
    accessToken: string;
    refreshToken: string;
}

// User object used inside our application
export interface AuthUser {
    id: number;
    username: string;
    firstName: string;
    lastName: string;
    email: string;
    name: string;
    image: string;
}