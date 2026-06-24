import breadImage from "./images/bread.jpg";
import croissantImage from "./images/Croissant.jpg";
import applepieImage from "./images/Applepie.jpg";


const products = [[breadImage,"Price: 2 euros","Delicious freshly baked bread"],
                [croissantImage,"Price: 3.50 euros","Delicious italian croissant"],
                [applepieImage,"Price: 4 euros","Delicious and aromatic freshly baked applepie"]];

function menuContent() {
    const content = document.querySelector("#content");
    content.textContent = "";
    content.style.backgroundImage = "";
    const menu = document.createElement("div");
    menu.id = "menuContainer";
    for (let i=0;i<3;i++) {
        const product = document.createElement("div");
        product.classList.add("product");
        const productImage = document.createElement("div");
        productImage.style.backgroundImage = `url(${products[i][0]})`;
        const productPrice = document.createElement("p");
        productPrice.textContent = products[i][1];
        const productDescription = document.createElement("p");
        productDescription.textContent = products[i][2];
        product.appendChild(productImage);
        product.appendChild(productPrice);
        product.appendChild(productDescription);
        menu.appendChild(product);
    }
    content.appendChild(menu);
}


export default menuContent;