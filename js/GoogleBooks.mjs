const apiKey = 'AIzaSyBTL6bRmEz9EWgAdarDibpq_MrDZLmg9uY';

export default class GoogleServices {
    constructor(query, maxResult) {
        this.query = query; // Search query for Google Books API
        this.maxResult = maxResult; // Maximum number of results to fetch
    }

    async getData() {
        // Construct API URL with query and key
        const url = `https://www.googleapis.com/books/v1/volumes?q=${this.query}&maxResults=${this.maxResult}&key=${apiKey}`;
    
        try {
            const response = await fetch(url); // Fetch data from API
            const data = await response.json(); // Parse JSON response
            return data; // Return fetched data
        } catch (error) {
            console.error('Error fetching books:', error);
            return null; // Return null in case of an error
        }
    }
}