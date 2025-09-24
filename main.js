import './style.css';
import products from '/api/product.json';
import showProductContainer from './showProductContiner';
import { menuButtonToggel } from './menuButtonToggel';
import { closeButtonToggel } from './closeButtonToggel';

const searchBox = document.querySelector('.Search-Input');


if (products && products.length > 0) {
  showProductContainer(products); 
} else {
  console.error("No products found!");
}

if (searchBox) {
  searchBox.addEventListener('input', function () {
    let inputValue = searchBox.value.toLowerCase();
    let filteredProducts = products.filter(currPro =>
      currPro.name.toLowerCase().includes(inputValue) 
    );
    showProductContainer(filteredProducts); 
  });
} else {
  console.error("Search box not found!");
}

const menu = document.querySelector('#menu-icon').addEventListener('click', function (event) {
  menuButtonToggel(event);
});

const close = document.querySelector('#crossB').addEventListener('click', function (event) {
  closeButtonToggel(event);
});