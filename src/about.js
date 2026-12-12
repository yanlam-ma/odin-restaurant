import odinImage from "./odin.png";

export function loadAbout() {

    const container = document.createElement("div");
    container.classList.add("about-container");

    const image = document.createElement("img");
    image.src = odinImage;

    const headline = document.createElement("h1");
    headline.textContent = "About Page";

    const text = document.createElement("div");
    text.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

    container.appendChild(image);
    container.appendChild(headline);
    container.appendChild(text);

    return container;
}

