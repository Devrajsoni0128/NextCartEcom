import getProductFromLS from "./getProductFromLS"

const updateCartTotalPrice = () => {
    let LsDataArray = getProductFromLS()


    const subTotalPrice = document.querySelector('.productSubTotal')
    const finalTotalPrice = document.querySelector('.productFinalTotal')

    let totalPrice = LsDataArray.reduce((acc, curElem) => acc + curElem.price, 0);
    totalPrice = Number(totalPrice.toFixed(2))
    
    subTotalPrice.innerHTML = `₹${totalPrice}`

    if(totalPrice !== 0){
        finalTotalPrice.innerHTML = `₹${totalPrice + 50}`
    }

    else{
        finalTotalPrice.innerHTML = `0`
    }
    
}

export default updateCartTotalPrice