import { getLocalStorage, setLocalStorage } from "./utils.mjs";

export default class BookDetails {
    constructor(bookId, dataSource) {
        this.bookId = bookId; // Unique identifier for the book
        this.book = {}; // Object to store book details
        this.dataSource = dataSource; // Data source for fetching book details
        this.isSaved = false; // Track whether the book is saved
        this.favButton = document.getElementById("favButton"); // Reference to favorite button
    }

    async init() {
        try {
            // Fetch book details using the provided data source
            this.book = await this.dataSource.findBookById(this.bookId);
            this.renderBookDetails(this.book); // Render book details in the UI
        } catch (error) {
            console.error("Error initializing book details:", error);
        }

        // Check if the book is already saved
        this.checkIfSaved();
        this.setFavButton();
        this.addEventListeners();
    }

    checkIfSaved() {
        const storedBooks = getLocalStorage("saved");
        const savedBooks = Array.isArray(storedBooks)
            ? storedBooks
            : getLocalStorage("favorites");

        if (Array.isArray(savedBooks)) {
            this.isSaved = savedBooks.some(book => book.id === this.book.id);
        }
    }

    saveBook() {
        this.checkIfSaved();
        const storedBooks = getLocalStorage("saved");
        let savedBooks = Array.isArray(storedBooks)
            ? storedBooks
            : getLocalStorage("favorites");

        if (!Array.isArray(savedBooks)) {
            savedBooks = [];
        }

        if (!this.isSaved) {
            savedBooks.push(this.book);
            this.isSaved = true;
            this.favButton.textContent = "Remove saved book";
        }

        setLocalStorage("saved", savedBooks);
    }

    removeSavedBook() {
        const storedBooks = getLocalStorage("saved");
        let savedBooks = Array.isArray(storedBooks)
            ? storedBooks
            : getLocalStorage("favorites");

        if (!Array.isArray(savedBooks)) {
            savedBooks = [];
        }

        const index = savedBooks.findIndex(book => book.id === this.book.id);

        if (index !== -1) {
            savedBooks.splice(index, 1);
            setLocalStorage("saved", savedBooks);
            this.isSaved = false;
            this.favButton.textContent = "Save book";
        } else {
            console.warn("Book was not found in saved books.");
        }
    }

    renderBookDetails(data) {
        document.getElementById("book-cover").src = data.volumeInfo.imageLinks ? data.volumeInfo.imageLinks.thumbnail : '/images/book-cover.webp';
        document.getElementById("book-cover").alt = data.volumeInfo.title || "Unknown Title";
        document.getElementById("book-title").textContent = data.volumeInfo.title || "Unknown Title";
        document.getElementById("book-author").textContent = data.volumeInfo.authors ? data.volumeInfo.authors.join(", ") : "Unknown Author";
        document.getElementById("book-description").innerHTML = data.volumeInfo.description || "No description available.";
        document.getElementById("book-publisher").textContent = data.volumeInfo.publisher || "Unknown Publisher";
        document.getElementById("book-date").textContent = data.volumeInfo.publishedDate || "Unknown Date";
        document.getElementById("book-pages").textContent = data.volumeInfo.pageCount || "N/A";
    }

    addEventListeners() {
        this.favButton.addEventListener("click", () => {
            this.favButton.style.transform = "scale(0.9)";
            setTimeout(() => {
                this.favButton.style.transform = "scale(1)";
            }, 150);

            // Toggle saved status
            if (this.isSaved) {
                this.removeSavedBook();
            } else {
                this.saveBook();
            }
        });
    }

    setFavButton() {
        this.favButton = document.getElementById("favButton");
        if (this.isSaved) {
            this.favButton.textContent = "Remove saved book";
        } else {
            this.favButton.textContent = "Save book";
        }
    }
}