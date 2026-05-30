import { useState } from "react";
import { searchBooks } from "../api/booksApi";
import BookCard from "../components/BookCard";
import FavoritesList from "../components/FavoritesList";
import HistoryList from "../components/HistoryList";

function Home() {
    const [searchData, setSearchData] = useState({
        title: "",
        author: "",
        language: "",
        publishedAfter: ""
    });

    const [books, setBooks] = useState([]);

    const handleChange = (e) => {
        setSearchData({
            ...searchData,
            [e.target.name]: e.target.value
        });
    };

    const handleSearch = async () => {
        try {
            const payload = {
                title: searchData.title || null,
                author: searchData.author || null,
                language: searchData.language || null,
                publishedAfter: searchData.publishedAfter
                    ? Number(searchData.publishedAfter)
                    : null
            };

            console.log("Payload enviado:", payload);

            const results = await searchBooks(payload);
            setBooks(results);
        } catch (error) {
            console.error("Search error:", error);
            alert(error.message);
        }
    };

    return (
        <div>
            <h1>📚 Smart Book Finder</h1>

            <input
                name="title"
                placeholder="Title"
                value={searchData.title}
                onChange={handleChange}
            />

            <input
                name="author"
                placeholder="Author"
                value={searchData.author}
                onChange={handleChange}
            />

            <input
                name="language"
                placeholder="Language"
                value={searchData.language}
                onChange={handleChange}
            />

            <input
                type="number"
                name="publishedAfter"
                placeholder="Published After"
                value={searchData.publishedAfter}
                onChange={handleChange}
            />

            <button onClick={handleSearch}>
                Search
            </button>

            <hr />

            <h2>Search Results</h2>

            {books.map((book) => (
                <BookCard
                    key={book.key}
                    book={book}
                />
            ))}

            <hr />

            <FavoritesList />

            <hr />

            <HistoryList />
        </div>
    );
}

export default Home;