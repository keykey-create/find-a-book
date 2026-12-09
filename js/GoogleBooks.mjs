const apiKey = 'AIzaSyBTL6bRmEz9EWgAdarDibpq_MrDZLmg9uY';

export default class GoogleServices {
    constructor(query, maxResult) {
        this.query = query; // Search query for Google Books API
        this.maxResult = maxResult; // Maximum number of results to fetch
    }

    async getData() {
        const params = new URLSearchParams({
            q: this.query && this.query.trim() ? this.query.trim() : "books",
            maxResults: String(this.maxResult),
            key: apiKey
        });
        const url = `https://www.googleapis.com/books/v1/volumes?${params}`;
    
        try {
            const response = await fetch(url); // Fetch data from API
            const data = await response.json(); // Parse JSON response
            return data; // Return fetched data
        } catch (error) {
            console.error('Error fetching books:', error);
            return null; // Return null in case of an error
        }
    }



    async getBooksByAuthors(authorNames) {
        if (!authorNames || authorNames.length === 0) {
            return [];
        }

        try {
            const responses = await Promise.all(authorNames.map(async authorName => {
                const params = new URLSearchParams({
                    q: `inauthor:"${authorName}"`,
                    maxResults: "40",
                    key: apiKey
                });
                const response = await fetch(`https://www.googleapis.com/books/v1/volumes?${params}`);
                if (!response.ok) {
                    throw new Error(`Google Books request failed with status ${response.status}`);
                }
                return response.json();
            }));

            const books = responses.flatMap(data => data.items || []);
            const uniqueBooks = [...new Map(books.map(book => [book.id, book])).values()];
            return uniqueBooks
                .sort(() => 0.5 - Math.random())
                .slice(0, 4);
        } catch (error) {
            console.error("Error fetching books by author:", error);
            return [];
        }
    }

    async findBookById(bookId) {
        try {
            // Fetch book details by ID
            const response = await fetch(`https://www.googleapis.com/books/v1/volumes/${bookId}?key=${apiKey}`);
            const data = await response.json();
            return data; // Return book details
        } catch (error) {
            console.error("Error fetching book:", error);
            return null; // Return null if an error occurs
        }
    }
}