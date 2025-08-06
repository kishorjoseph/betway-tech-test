
import { NextResponse } from "next/server";

export async function GET() {
    return NextResponse.json({
        title: "Login",
        subtitle: "New customer?",
        registerLinkText: "Register here",
        usernamePlaceholder: "Username",
        passwordPlaceholder: "Password",
        loginButtonText: "Login",
        forgotLinkText: "Forgot Username/Password",
    });
}
