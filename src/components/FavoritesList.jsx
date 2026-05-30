import { useEffect, useState } from "react";
import { getFavorites } from "../api/booksApi";

function FavoritesList() {

    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        loadFavorites();
    }, []);

    const loadFavorites = async () => {
        const data = await getFavorites();
        setFavorites(data);
    };

    return (
        <div>
            <h2>⭐ Favorites</h2>

            {favorites.map((book) => (
                <div key={book.id}>
                    <p>{book.title}</p>
                </div>
            ))}
        </div>
    );
}

export default FavoritesList;