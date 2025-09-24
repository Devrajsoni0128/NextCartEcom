import './style.css'
import getProductFromLS from './getProductFromLS'
import productsDets from '/api/product.json'
import fetchDataFromLS from './fetchDataFromLS';
import removeToCart from './removeToCart';
import incrementAndDecrement from './incrementAndDecrement';
import updateCartTotalPrice from './updateCartTotalPrice';
import { closeButtonToggel } from './closeButtonToggel';
import { menuButtonToggel } from './menuButtonToggel';
 
let LsDataArray = getProductFromLS()

let filterProduct = productsDets.filter((curProd) => {
    return LsDataArray.some((curElem) => {
        return curElem.id === curProd.id;
    });
});

let productCartContainer = document.querySelector('#productCartContainer')
let productCartTemplate = document.querySelector('#productCartTemplate')

const showCartProduct = () => {
    filterProduct.forEach(function(curProduct){

        let someDatefromLS = fetchDataFromLS(curProduct.id , curProduct.price)

        let cartProductClone = document.importNode(productCartTemplate.content , true)

        cartProductClone.querySelector('.category').textContent = curProduct.category
        cartProductClone.querySelector('.productImage').src = curProduct.image
        cartProductClone.querySelector('.productName').textContent = curProduct.name
        cartProductClone.querySelector('.productPrice').textContent = someDatefromLS.price
        cartProductClone.querySelector('.productQuantity').textContent = someDatefromLS.quantity
        cartProductClone.querySelector('#cardValue').setAttribute('id' ,`card${curProduct.id}` )

        cartProductClone.querySelector('.stockElement').addEventListener('click', function(event){
            incrementAndDecrement(event, curProduct.id ,curProduct.stock  ,curProduct.price)
        })
        

        cartProductClone.querySelector('.remove-to-cart-button').addEventListener('click', function(event){
            removeToCart(curProduct.id)
        })

        productCartContainer.appendChild(cartProductClone)

    })
}

showCartProduct()

updateCartTotalPrice()


const menu = document.querySelector('#menu-icon').addEventListener('click', function (event) {
  menuButtonToggel(event);
});

const close = document.querySelector('#crossB').addEventListener('click', function (event) {
  closeButtonToggel(event);
});