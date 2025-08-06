import { LoginUIText } from "../types/types";

export async function fetchLoginUIText(): Promise<LoginUIText> {
    const res = await fetch("/api/login-text");
    if (!res.ok) throw new Error("Failed to fetch login static text");
    return res.json();
}