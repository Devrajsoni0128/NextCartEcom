import getProductFromLS from "./getProductFromLS"
import showPopUp from "./showPopUp"
import updateCartValue from "./updateCartValue"

getProductFromLS()

const addToCard = (event, id, stock) => {

    const arrLocalStorageProduct = getProductFromLS()

    const currentProduct = document.querySelector(`#card${id}`)

    let quantity = currentProduct.querySelector('.productQuantity').innerText

    let price = currentProduct.querySelector('.productPrice').innerText


    price = price.replace("₹", "")
    quantity = Number(quantity) 

    let existingProduct = arrLocalStorageProduct.find((currProd) => {
        return currProd.id === id
    })

    if (existingProduct) {
        quantity = Number(existingProduct.quantity) + quantity;
        price = Number(price)
        price = Number(price * quantity)

        let updateProductData = {id , quantity , price}
        let updateProductArray = arrLocalStorageProduct.map((currProd) => {
            return currProd.id ===id ? updateProductData : currProd
        })

        localStorage.setItem('cartProduct', JSON.stringify(updateProductArray))
        showPopUp('added' , id)
    }

    if (existingProduct) {
        return false
    }

    price = Number(price)
    price = Number(price * quantity)

    arrLocalStorageProduct.push({ id, quantity, price })

    localStorage.setItem('cartProduct', JSON.stringify(arrLocalStorageProduct))

    const cartButton = document.querySelector('#cartBottom')

    updateCartValue(arrLocalStorageProduct)

    showPopUp('added' , id)
}

export default addToCard 