import "./styles.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";

const content = document.querySelector("#content");

function switchTab(pageLoader) {
    content.replaceChildren(pageLoader());
}

document.querySelector("#homeButton").addEventListener("click", () => switchTab(loadHome));
document.querySelector("#menuButton").addEventListener("click", () => switchTab(loadMenu));
document.querySelector("#aboutButton").addEventListener("click", () => switchTab(loadAbout));

switchTab(loadHome);