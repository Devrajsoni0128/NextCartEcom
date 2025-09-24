import getProductFromLS from "./getProductFromLS"
import updateCartTotalPrice from "./updateCartTotalPrice"

const incrementAndDecrement = (event, id, stock, price) => {
    const currentProduct = document.querySelector(`#card${id}`)
    const productQuantity = currentProduct.querySelector('.productQuantity')
    const productPrice = currentProduct.querySelector('.productPrice')

    let quantity = 1
    let localStoragePrice = 0

    let LsDataArray = getProductFromLS()

    let existingProduct = LsDataArray.find((curPro) => {
        return (curPro.id === id)
    })

    if (existingProduct) {
        quantity = existingProduct.quantity
        localStoragePrice = existingProduct.price
    }
    else {
        localStoragePrice = price
        price = price
    }


    if (event.target.classList.contains('cartIncrement')) {
        if (quantity < stock) {
            quantity++;
        }
    }

    if (event.target.classList.contains('cartDecrement')) {
        if (quantity > 1) {
            quantity--;
        }
    }

    localStoragePrice = price * quantity
    localStoragePrice = Number(localStoragePrice.toFixed(2))

    productQuantity.innerHTML = quantity
    productPrice.innerHTML = localStoragePrice

    let updateProductData = { id, quantity, price: localStoragePrice }
    let updateProductArray = LsDataArray.map((currProd) => {
        return currProd.id === id ? updateProductData : currProd
    })

    localStorage.setItem('cartProduct', JSON.stringify(updateProductArray))

    updateCartTotalPrice()

}

export default incrementAndDecrement