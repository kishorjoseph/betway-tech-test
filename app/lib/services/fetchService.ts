
export const fetchPost = async <T>(url: string, body: Record<string, any>): Promise<T> => {
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || "Request failed");
        }

        const data: T = await response.json();
        return data;
    } catch (error) {
        throw new Error(`Request to ${url} failed: ${(error as Error).message}`);
    }
};
