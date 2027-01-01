import "server-only";
import { NextRequest } from "next/server";

interface AuthenticatedUser {
    id: number;
    username: string;
}

export async function verifyAuth(request: NextRequest): Promise<AuthenticatedUser | null> {
    try {
        // Get authorization header
        const authorization = request.headers.get("Authorization");

        if (!authorization?.startsWith("Bearer ")) {
            return null;
        }

        // Extract access token
        const token = authorization.substring(7);

        // Verify token with DummyJSON
        const response = await fetch("https://dummyjson.com/auth/me", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
        });

        if (!response.ok) {
            return null;
        }

        // Get authenticated user details
        const user: AuthenticatedUser = await response.json();

        return user;

    } catch (error) {
        console.error("Authentication verification failed:", error);
        return null;
    }
}