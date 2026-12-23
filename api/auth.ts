import authApi from "@/lib/authApi";
import type { LoginCredentials, AuthResponse, AuthUser } from "@/features/auth/types/authType";

// Login user
export async function loginUser(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await authApi.post<AuthResponse>("/auth/login", {
        username: credentials.username.trim(),
        password: credentials.password,
    });

    return response.data;
}

// Get authenticated user
export async function getAuthenticatedUser(): Promise<AuthUser> {
    const response = await authApi.get<AuthResponse>("/auth/me");
    const user = response.data;
    return {
        id: user.id,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        name: `${user.firstName} ${user.lastName}`.trim(),
        image: user.image,
    };
}
