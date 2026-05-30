const BASE_URL = "http://localhost:8080/api/books";

export async function searchBooks(searchRequest) {
    const response = await fetch(`${BASE_URL}/search`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(searchRequest),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Search failed: ${response.status} - ${errorText}`);
    }

    return response.json();
}

export async function getFavorites() {
    const response = await fetch(`${BASE_URL}/favorites`);

    if (!response.ok) {
        throw new Error("Failed to load favorites");
    }

    return response.json();
}

export async function saveFavorite(book) {
    const response = await fetch(`${BASE_URL}/favorites`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            bookKey: book.key,
            title: book.title,
            authorName: book.authorName,
            publishYear: book.firstPublishYear,
            coverUrl: book.coverUrl
        })
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to save favorite: ${response.status} - ${errorText}`);
    }

    return response.json();
}

export async function getHistory() {
    const response = await fetch(`${BASE_URL}/history`);

    if (!response.ok) {
        throw new Error("Failed to load history");
    }

    return response.json();
}