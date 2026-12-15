import { NextRequest, NextResponse } from "next/server";
const protectedRoutes = ["/home", "/explore", "/mylibrary", "/tracker", "/analytics"];
const publicRoutes = ["/login"];

export function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;
    const isProtected = protectedRoutes.some((route) =>
        path === route || path.startsWith(`${route}/`)
    );

    const isPublic = publicRoutes.includes(path);

    const token = request.cookies.get("access_token")?.value;

    // Redirect unauthenticated users to login.
    if(isProtected && !token){
        return NextResponse.redirect(
            new URL("/login", request.url)
        );
    }

    // Redirect authenticated users to workflow selection
    if(isPublic && token){
        return NextResponse.redirect(
            new URL("/home", request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/home/:path*", "/explore/:path*", "/mylibrary/:path*", "/tracker/:path*", "/analytics/:path*", "/login"],
};