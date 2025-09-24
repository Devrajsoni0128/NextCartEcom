import addToCard from "./addToCard";
import productQuantityToggle from "./productQuantityToggle";

const productTemplate = document.querySelector('#productTemplate');
const productsSection = document.querySelector('#products-section');

const showProductContainer = (products) => {
  if (!productsSection) {
    console.error("Product container not found!");
    return;
  }
  productsSection.innerHTML = '';

  products.forEach(function (currElem) {
    const product = document.importNode(productTemplate.content, true);
    product.querySelector('#cardValue').setAttribute('id', `card${currElem.id}`);
    product.querySelector(".category").textContent = currElem.category;
    product.querySelector(".productName").textContent = currElem.name;
    product.querySelector(".productDescription").textContent = currElem.description;
    product.querySelector(".productPrice").textContent = `₹${currElem.price}`;
    product.querySelector(".productStock").textContent = currElem.stock;
    product.querySelector(".porductImage").src = currElem.image;

    product.querySelector('.stockElement').addEventListener('click', function (dets) {
      productQuantityToggle(dets, currElem.id, currElem.stock);
    });

    product.querySelector('.add-to-card').addEventListener('click', function (dets) {
      addToCard(dets, currElem.id, currElem.stock);
    });

    productsSection.append(product); 
  });
};

export default showProductContainer;
