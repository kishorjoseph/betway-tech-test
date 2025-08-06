import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function POST(req: NextRequest) {
    try {
        const { name, email, password } = await req.json();
        if (!name || !email || !password) {
            return NextResponse.json(
                { error: "Fields missing: name, email, and password" },
                { status: 400 }
            );
        }

        const response = {
            accountId: uuidv4(),
            accountStatus: "created",
            name: "John Doe",
            registeredCountry: "GBR",
        };

        return NextResponse.json(response, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { error: "Invalid request" },
            { status: 400 }
        );
    }
}
