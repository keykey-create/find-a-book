import GoogleServices from "./GoogleBooks.mjs";
import OpenLibraryServices from "./openlibrary.mjs";
import BookList from "./BookList.mjs";
import AuthorList from "./authorlist.mjs";

// Initialize Google Books data source and book list component
const gDataSource = new GoogleServices();
const gListElement = document.getElementById("book-cards");
const bookList = new BookList(gDataSource, gListElement);

// Initialize Open Library data source and author list component
const oDataSource = new OpenLibraryServices();
const oListElement = document.getElementById("author-cards");
const authorList = new AuthorList(oDataSource, oListElement);

async function loadHomePage() {
    const weeklyAuthors = await authorList.listWeeklyAuthors();
    await bookList.listDailyBooks(weeklyAuthors);
}

loadHomePage();

// Add click effect animation to the CTA button
document.getElementById("ctaButton").addEventListener("click", function() {
    this.style.transform = "scale(0.9)";
    setTimeout(() => {
        this.style.transform = "scale(1)";
    }, 150);
});