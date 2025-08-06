import { FooterText } from "../types/types";

export async function getFooterText(): Promise<FooterText> {
    const response = await fetch('/api/footer');
    if (!response.ok) {
        throw new Error(`Failed to fetch footer text: ${response.statusText}`);
    }
    return response.json();
}