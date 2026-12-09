import { renderListWithTemplate, isNewWeek, getLocalStorage, setLocalStorage } from "./utils.mjs";

// Function to generate HTML template for an author card to display in the list
function authorCardTemplate(author) {
  const name = author.name || author.title || 'Unknown Author';
  const bio = author.bio || author.extract || 'No biography available in Open Library.';
  const image = author.photoUrl || author.thumbnail?.source || '/images/book-cover.webp';
  const safeName = name.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
  const safeBio = bio.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
  const authorUrl = author.key
    ? `/search/author.html?key=${encodeURIComponent(author.key)}`
    : `/search/author.html?name=${encodeURIComponent(name)}`;

  return `<li class="author-card">
            <img src="${image}" alt="${safeName}">
            <div>
                <h2><a href="${authorUrl}">${safeName}</a></h2>
                <p>${safeBio}</p>
            <div>
    </li>`;
}

export default class AuthorList {

  constructor(dataSource, listElement) {
    this.dataSource = dataSource; // Data source for fetching authors
    this.listElement = listElement; // The element where author list will be rendered
  }

  async listWeeklyAuthors() {
    try {
      // Check if it's a new week to fetch fresh data
      if (isNewWeek()) {
        const authorList = await this.dataSource.getRandomData(); // Fetch random author data
        if (authorList && authorList.length > 0) {
          setLocalStorage("weekly-openlibrary-authors", authorList); // Store authors in local storage
          this.renderList(authorList); // Render the list of authors
          return authorList;
        } else {
          console.warn("No authors received from API."); // Log warning if API returns no data
          return [];
        }
      } else {
        // Retrieve stored authors from local storage if available
        const storedAuthorList = getLocalStorage("weekly-openlibrary-authors");
        if (storedAuthorList && storedAuthorList.length > 0) {
          this.renderList(storedAuthorList); // Render stored author list
          return storedAuthorList;
        } else {
          console.warn("No stored authors found. Fetching new data..."); // Log warning if no stored data exists
          const authorList = await this.dataSource.getRandomData(); // Fetch new data
          setLocalStorage("weekly-openlibrary-authors", authorList); // Store new data
          this.renderList(authorList); // Render the new list
          return authorList;
        }
      }
    } catch (error) {
      console.error("Error fetching weekly authors:", error); // Log any errors that occur during fetching
      return [];
    }
  }

  // Render the list of authors using a provided template function
  renderList(list) {
    renderListWithTemplate(authorCardTemplate, this.listElement, list);
  }

}
