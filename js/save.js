import { getLocalStorage } from "./utils.mjs";
import BookList from "./BookList.mjs";

// Retrieve saved books from localStorage or initialize an empty array
const storedBooks = getLocalStorage("saved");
const savedBooks = Array.isArray(storedBooks)
    ? storedBooks
    : getLocalStorage("favorites") || [];

const listElement = document.getElementById("book-cards"); // Reference to book list container
const bookList = new BookList(savedBooks, listElement); // Initialize BookList instance with saved books

// Check if saved books exist and display them, otherwise show a placeholder message
if (Array.isArray(savedBooks) && savedBooks.length > 0) {
    bookList.listFavoriteBooks(savedBooks); // Render saved books
} else {
    listElement.innerHTML = "<p><br><br><br><br><br><br>No saved books yet. Start Saving some books that you would like to come back to!<br><br><br><br><br><br></p>";
}
