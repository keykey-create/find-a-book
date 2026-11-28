// Function to dynamically load the header and footer into a page
export async function loadHeaderFooter(headerSRC, footerSRC, navSRC) {
    const headerTemplate = await loadTemplate(headerSRC);
    const headerElement = document.querySelector("#header");

    const footerTemplate = await loadTemplate(footerSRC);
    const footerElement = document.querySelector("#footer");

    const navTemplate = await loadTemplate(navSRC);
    const navElement = document.querySelector("#animatedNav");

    renderWithTemplate(headerTemplate, headerElement);
    renderWithTemplate(footerTemplate, footerElement);
    renderWithTemplate(navTemplate, navElement);
}