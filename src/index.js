import "./styles.css";
import homeContent from "./home.js";
import aboutContent from "./about.js";
import menuContent from "./menu.js";

console.log("Welcome to my restaurant page");

homeContent();

const homeButton = document.querySelector("#home");
const menuButton = document.querySelector("#menu");
const aboutButton = document.querySelector("#about");

homeButton.addEventListener("click", () => {
    homeContent();
});
menuButton.addEventListener("click", () => {
    menuContent();
});
aboutButton.addEventListener("click", () => {
    aboutContent();
});
