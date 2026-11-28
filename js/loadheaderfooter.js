import { loadHeaderFooter } from "./utils.mjs";

// Define file paths for header, and footer partials
const headerSRC = "../../pages/partials/header.html";
const footerSRC = "../../pages/partials/footer.html";

// Load header, footer, and navigation elements dynamically
loadHeaderFooter(headerSRC, footerSRC, navSRC).then(() => {
    // Select the hamburger button and navigation menu elements
    const hamburgerElement = document.querySelector("#hamButton");
    const navElement = document.querySelector("#animatedNav");
});