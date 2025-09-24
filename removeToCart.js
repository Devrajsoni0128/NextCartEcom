import getProductFromLS from "./getProductFromLS"
import showPopUp from "./showPopUp"
import updateCartTotalPrice from "./updateCartTotalPrice"
import updateCartValue from "./updateCartValue"

const removeToCart = (id) => {
    let LsDataArray = getProductFromLS()

    let filteredArrayLS = LsDataArray.filter((curPro) =>{
        return (curPro.id !== id)
    })

    LsDataArray = localStorage.setItem('cartProduct', JSON.stringify(filteredArrayLS))

    let targetDivtoRemove = document.querySelector(`#card${id}`)
    if(targetDivtoRemove){
        targetDivtoRemove.remove()

        showPopUp('removed' , id)
    }

    updateCartValue(filteredArrayLS)
    updateCartTotalPrice()
}

export default removeToCart