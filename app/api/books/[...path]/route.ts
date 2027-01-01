import { NextRequest, NextResponse } from "next/server";

const OPEN_LIBRARY_URL = "https://openlibrary.org";
const DUMMY_JSON_URL = "https://dummyjson.com";

// Handle GET requests
export async function GET(request: NextRequest,
    // This receives the dynamic route parameters from your Next.js route.
    { params }: { params: Promise<{ path: string[] }> }
) {
    try {
        // Get token from request header
        const authorization = request.headers.get("Authorization");

        if(!authorization){
            return NextResponse.json(
                { message: "Authentication token is required." },
                { status: 401 }
            );
        }

        // Verify token with DummyJSON
        const authResponse = await fetch(`${DUMMY_JSON_URL}/auth/me`, {
            headers: {
                Authorization: authorization,
            },
            cache: "no-store",
        });

        if(!authResponse.ok){
            return NextResponse.json(
                { message: "Invalid or expired token." },
                { status: 401 }
            );
        }

        // Get requested Open Library endpoint
        const { path } = await params; //URL FROM FRONTEND
        const endpoint = path.join("/");
        const searchParams = new URL(request.url).search; //it take only search param from url

        // Request Open Library
        const openLibraryResponse = await fetch(
            `${OPEN_LIBRARY_URL}/${endpoint}${searchParams}`,
            {
                cache: "no-store",
            }
        );

        const data = await openLibraryResponse.json();

        return NextResponse.json(data, {
            status: openLibraryResponse.status,
        });

    }catch(error){
        console.error("Books API Proxy Error:", error);

        return NextResponse.json(
            { message: "Unable to fetch books." },
            { status: 500 }
        );
    }
}

// username: omdpatel2109_db_user
// password: pNeTTlKxhK525CGo
// mongodb+srv://<db_username>:<db_password>@booknestcluster.ha9bkrt.mongodb.net/