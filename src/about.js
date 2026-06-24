import bakeryImage from "./images/bakeryBG.jpg";


function aboutContent() {
    const content = document.querySelector("#content");
    content.textContent = "";
    content.style.backgroundImage = `url(${bakeryImage})`;
    const aboutInfo = document.createElement("div");
    aboutInfo.id = "aboutDiv";
    const heading2 = document.createElement("h2");
    heading2.textContent = "Rocco Princi 40 year old history";
    const para = document.createElement("p");
    para.textContent = `Rocco Princi opened his first bakery in Milan in 1986 with a simple belief:
     great bread changes everything. Using age-old Calabrian recipes passed down through his family, 
     Princi quickly earned a reputation for exceptional sourdough, focaccia, and pastries made 
     fresh every morning. Word spread fast. Milanese locals lined up before dawn for his warm loaves, 
     and chefs across the city took notice. Four decades later, Princi has grown into an internationally 
     recognized name, with locations in London, New York, and Seattle — including a celebrated partnership 
     with Starbucks Reserve. Yet every loaf still carries the soul of that original Milan bakery.`
    aboutInfo.appendChild(heading2);
    aboutInfo.appendChild(para);
    content.appendChild(aboutInfo);
}

export default aboutContent;