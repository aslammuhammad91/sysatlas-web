import { API_BASE_URL } from "./config";

export async function getSystem(id: number) {
    const res = await fetch(`${API_BASE_URL}/systems/${id}`, {
        cache: "no-store"
    });

    if (!res.ok) {
        throw new Error("Failed to fetch system");
    }

    return res.json();
}