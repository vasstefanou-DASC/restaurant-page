import bakeryImage from "./images/bakeryBG.jpg";

function homeContent() {
    const content = document.querySelector("#content");
    content.textContent = "";
    content.style.backgroundImage = `url(${bakeryImage})`;

    const heading1 = document.createElement("h1");
    heading1.textContent = "Rocco Princi";
    const para = document.createElement("p");
    para.textContent = "The best and the tastiest bakery in Italy serving fresh bread for over 40 years!"
    content.appendChild(heading1);
    content.appendChild(para);
}

export default homeContent;