import OpenLibraryServices from "./openlibrary.mjs";

const params = new URLSearchParams(window.location.search);
const authorName = params.get("name");
const authorKey = params.get("key");
const nameElement = document.getElementById("author-name");
const bioElement = document.getElementById("author-bio");
const imageElement = document.getElementById("author-image");
const worksElement = document.getElementById("author-works");
const statusElement = document.getElementById("author-status");

async function loadAuthorPage() {
    if (!authorName && !authorKey) {
        statusElement.textContent = "No author was specified.";
        return;
    }

    try {
        const services = new OpenLibraryServices();
        const author = authorKey
            ? await services.getAuthorDetails(authorKey, authorName)
            : await services.getData(authorName);
        if (!author) {
            statusElement.textContent = "No matching author was found in Open Library.";
            return;
        }

        nameElement.textContent = author.name;
        document.title = `${author.name} - Find A Book`;
        bioElement.textContent = author.bio || "No biography is available in Open Library.";

        if (author.photoUrl) {
            imageElement.src = author.photoUrl;
            imageElement.alt = `Portrait of ${author.name}`;
            imageElement.hidden = false;
        }

        if (author.works.length === 0) {
            statusElement.textContent = "No works were found for this author.";
            return;
        }

        author.works.forEach(work => {
            const item = document.createElement("li");
            const link = document.createElement("a");
            link.textContent = work.title || "Untitled work";
            if (work.key) {
                link.href = `https://openlibrary.org${work.key}`;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
            }
            item.append(link);
            worksElement.append(item);
        });
    } catch (error) {
        console.error("Error loading author page:", error);
        statusElement.textContent = "Could not load this author from Open Library.";
    }
}

loadAuthorPage();
