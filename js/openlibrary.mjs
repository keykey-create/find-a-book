
export default class OpenLibraryServices {
    constructor() {
        // List of famous authors to be used for fetching random author data
        // I just googled "famous authors" and copied the list from the first page of results. I also added some authors that I personally like.
        this.famousAuthors = [
            "William Shakespeare", "Agatha Christie","Leo Tolstoy", "Jane Austen", "Mark Twain", "Charles Dickens",
            "Fyodor Dostoevsky", "George Orwell", "Virginia Woolf", "J.R.R. Tolkien", "Ernest Hemingway",
            "Gabriel García Márquez", "Franz Kafka", "Homer", "James Joyce", "Harper Lee",
            "Miguel de Cervantes", "Emily Dickinson", "Herman Melville", "Victor Hugo", "Dante Alighieri",
            "J.K. Rowling", "Agatha Christie", "Oscar Wilde", "Edgar Allan Poe", "Toni Morrison",
            "Marcel Proust", "John Steinbeck", "Arthur Conan Doyle", "Aldous Huxley", "C.S. Lewis",
            "F. Scott Fitzgerald", "Kurt Vonnegut", "Walt Whitman", "H.P. Lovecraft", "Albert Camus",
            "Jean-Paul Sartre", "Stephen King", "Alexandre Dumas", "Rudyard Kipling", "Anton Chekhov",
            "Philip K. Dick", "Isaac Asimov", "Ray Bradbury", "George R.R. Martin", "Robert Louis Stevenson",
            "Mary Shelley", "Bram Stoker", "Emily Brontë", "Charlotte Brontë", "Jules Verne",
            "Voltaire", "T.S. Eliot", "H.G. Wells", "Henry James", "Jack London",
            "James Baldwin", "Chinua Achebe", "Maya Angelou", "Haruki Murakami", "J.D. Salinger",
            "E.M. Forster", "John Milton", "Plato", "Friedrich Nietzsche", "Karl Marx",
            "Noam Chomsky", "Simone de Beauvoir", "Sylvia Plath", "Margaret Atwood", "Salman Rushdie",
            "Kazuo Ishiguro", "Orhan Pamuk", "Isabel Allende", "Paulo Coelho", "Umberto Eco",
            "Milan Kundera", "Alice Munro", "José Saramago", "Chimamanda Ngozi Adichie", "Vladimir Nabokov",
            "Jorge Luis Borges", "Italo Calvino", "Roberto Bolaño", "Thomas Mann", "Hermann Hesse",
            "Johann Wolfgang von Goethe", "Bertolt Brecht", "Elfriede Jelinek", "Franz Werfel", "Erich Maria Remarque",
            "Yasunari Kawabata", "Kenzaburō Ōe", "Banana Yoshimoto", "Jun'ichirō Tanizaki", "Murasaki Shikibu",
            "Laozi", "Mo Yan", "Naguib Mahfouz", "Taha Hussein", "Khalil Gibran","Rick Riordan", "Suzanne Collins", "Veronica Roth", "John Green", "Rainbow Rowell",
            "Yaşar Kemal", "Nazım Hikmet", "Elif Shafak", "Ahmet Hamdi Tanpınar", "Peyami Safa"
        ];
    }

    async getData(query) {
        const response = await fetch(
            `https://openlibrary.org/search/authors.json?q=${encodeURIComponent(query)}`
        );
        if (!response.ok) {
            throw new Error(`Open Library author search failed with status ${response.status}`);
        }

        const { docs } = await response.json();
        const match = docs && docs[0];
        if (!match || !match.key) {
            return null;
        }

        return this.getAuthorDetails(match.key, match.name);
    }

    async getAuthorDetails(authorKey, fallbackName) {
        const authorPath = authorKey.startsWith("/") ? authorKey : `/authors/${authorKey}`;
        const [authorResponse, worksResponse] = await Promise.all([
            fetch(`https://openlibrary.org${authorPath}.json`),
            fetch(`https://openlibrary.org${authorPath}/works.json?limit=10`)
        ]);
        if (!authorResponse.ok || !worksResponse.ok) {
            throw new Error("Open Library could not load the author details and works.");
        }

        const author = await authorResponse.json();
        const worksData = await worksResponse.json();
        const bio = typeof author.bio === "string" ? author.bio : author.bio?.value;
        const photoId = author.photos && author.photos[0];
        const name = author.name || fallbackName;
        const photoUrl = photoId ? `https://covers.openlibrary.org/a/id/${photoId}-M.jpg` : "";
        const biography = bio || "No biography is available in Open Library.";

        return {
            key: authorPath,
            name,
            title: name,
            bio: biography,
            extract: biography,
            photoUrl,
            thumbnail: photoUrl ? { source: photoUrl } : null,
            content_urls: { desktop: { page: `https://openlibrary.org${authorPath}` } },
            works: worksData.entries || []
        };
    }

    async getRandomData() {
        const queries = [...this.famousAuthors].sort(() => 0.5 - Math.random()).slice(0, 4);
        const authors = await Promise.all(queries.map(async query => {
            try {
                return await this.getData(query);
            } catch (error) {
                console.error(`Error fetching Open Library author "${query}":`, error);
                return null;
            }
        }));
        return authors.filter(Boolean);
    }
}