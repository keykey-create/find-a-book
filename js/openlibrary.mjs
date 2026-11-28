// async function searchBooks(query) {
//   const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`;
  
//   try {
//     const response = await fetch(url);
//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }
    
//     const data = await response.json();
//     console.log(data.docs); // Array of matching book objects
//     return data.docs;
//   } catch (error) {
//     console.error("Failed to fetch books:", error);
//   }
// }
// I was practicing using the Open Library API to search for books by title. The function constructs a URL with the search query, fetches the data, and logs the results.
// I will change this a bit next week, but for now I just wanted to make sure I could connect with this API