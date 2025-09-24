const productQuantityToggle = (event , id , stock)=>{
    const currentElement = document.querySelector( `#card${id}`)

    const productQuantity = currentElement.querySelector('.productQuantity')

    let quantity = parseInt(productQuantity.getAttribute('data-quantity')) || 1
    
    if(event.target.className === 'QuantityIncrease'){
        if(stock > quantity){
            quantity += 1;
        }
        else if(stock === quantity){
                quantity = stock
        }
    } 

    if(event.target.className === 'QuantityDecrease'){
        if(quantity > 1){
            quantity -= 1
        }
    }
    
    productQuantity.innerHTML = quantity
    productQuantity.setAttribute('data-quantity' , quantity.toString())

    return quantity
}

export default productQuantityToggle