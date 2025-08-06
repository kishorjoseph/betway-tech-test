
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const { email, password } = await req.json();

        const loginResponse = await fetch(
            "https://fn-uks-dev-eng-fe-mock-svc.azurewebsites.net/api/sign-in",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                mode: "cors",
                body: JSON.stringify({ email, password }),
            }
        );

        if (!loginResponse.ok) {
            return NextResponse.json({ error: "Login failed" }, { status: loginResponse.status });
        }

        const data = await loginResponse.json();
        console.log(`Welcome ${data.name}`)
        return NextResponse.json(data);
    } catch (error) {
        console.error("API login error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
