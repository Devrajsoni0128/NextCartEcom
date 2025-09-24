import updateCartValue from "./updateCartValue"

const getProductFromLS = () =>{
    let cartProduct = localStorage.getItem('cartProduct')

    if(!cartProduct){
        return []
    }

    cartProduct = JSON.parse(cartProduct)
    updateCartValue(cartProduct)

    return cartProduct
}

export default getProductFromLS