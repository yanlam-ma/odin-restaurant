import "./styles.css";
// import odinImage from "./odin.png";

export function loadHome() {

    const container = document.createElement("div");
    container.classList.add("home-container");

    const headline = document.createElement("h1");
    headline.textContent = "Lam's Cha Chaan Teng";

    // const image = document.createElement("img");
    // image.src = odinImage;

    const introSection = document.createElement("div");
    introSection.classList.add("home-section");
    introSection.textContent = "Stepping into a Hong Kong cha chaan teng is a sensory rush of clattering porcelain, brisk Cantonese shouts, and the rich aroma of brewed tea. Beneath humming fluorescent lights, strangers share cramped booths, hunched over glass-topped tables tucked with laminated menus. These beloved neighborhood diners are the ultimate culinary crossroads where East meets West at lightning speed. Within minutes, waiters slam down steaming bowls of ham macaroni soup, golden condensed-milk French toast, and crisp pineapple buns oozing salted butter. Paired with a silky cup of stocking-filtered milk tea, a cha chaan teng delivers pure, unpretentious comfort that fuels the city’s relentless daily pace.";

    const hourSection = document.createElement("div");
    hourSection.classList.add("home-section");
    const hourTitle = document.createElement("h2");
    hourTitle.textContent = "Hours";
    hourSection.appendChild(hourTitle);
    const hourText = document.createElement("div");
    hourText.id = "hour-text";
    hourText.textContent = "Sunday: 8am - 8pm\nMonday: 6am - 6pm\nTuesday: 6am - 6pm\nWednesday: 6am - 6pm\nThursday: 6am - 10pm\nFriday: 6am - 10pm\nSaturday: 8am - 10pm";
    hourSection.appendChild(hourText);

    const locationSection = document.createElement("div");
    locationSection.classList.add("home-section");
    const locationTitle = document.createElement("h2");
    locationTitle.textContent = "Location";
    locationSection.appendChild(locationTitle);
    const locationText = document.createElement("div");
    locationText.id = "location-text";
    locationText.textContent = "Flat 12B, 14/F, Block 2, Harbour View Garden";
    locationSection.appendChild(locationText);

    container.appendChild(headline);
    // container.appendChild(image);
    container.appendChild(introSection);
    container.appendChild(hourSection);
    container.appendChild(locationSection);

    return container;
}

