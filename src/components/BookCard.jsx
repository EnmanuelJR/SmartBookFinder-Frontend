import { saveFavorite } from "../api/booksApi";

function BookCard({ book }) {
    const handleAddFavorite = async () => {
        try {
            console.log("Adding favorite:", book);

            await saveFavorite(book);

            alert("Book added to favorites!");
        } catch (error) {
            console.error("Favorite error:", error);
            alert(error.message);
        }
    };

    return (
        <div className="book-card">
            <img
                src={book.coverUrl || "https://placehold.co/120x180?text=No+Cover"}
                alt={book.title}
            />

            <div>
                <h3>{book.title}</h3>

                <p><strong>Author:</strong> {book.authorName || "Unknown"}</p>
                <p><strong>Published:</strong> {book.firstPublishYear || "Unknown"}</p>
                <p><strong>Editions:</strong> {book.editionCount || 0}</p>

                <button onClick={handleAddFavorite}>
                    ❤️ Add to Favorites
                </button>
            </div>
        </div>
    );
}

export default BookCard;