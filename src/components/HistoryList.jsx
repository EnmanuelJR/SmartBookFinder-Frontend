import { useEffect, useState } from "react";
import { getHistory } from "../api/booksApi";

function HistoryList() {

    const [history, setHistory] = useState([]);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        const data = await getHistory();
        setHistory(data);
    };

    return (
        <div>
            <h2>📜 Search History</h2>

            {history.map((item) => (
                <div key={item.id}>
                    <h4>{item.title}</h4>

                    {item.author && (
                        <p>Author: {item.author}</p>
                    )}

                    {item.language && (
                        <p>Language: {item.language}</p>
                    )}

                    {item.publishedAfter && (
                        <p>Published After: {item.publishedAfter}</p>
                    )}

                    <p>Results Found: {item.resultsCount}</p>

                    <p>{item.searchedAt}</p>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default HistoryList;