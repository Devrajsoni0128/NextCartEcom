import getProductFromLS from "./getProductFromLS"

const fetchDataFromLS = (id , price) => {
    let LsDataArray = getProductFromLS()

    let exsitingDets = LsDataArray.find((curPro) => {
        return (curPro.id === id)
    })
    let quantity = 1
    if(LsDataArray){
        quantity = exsitingDets.quantity
        price = exsitingDets.price
    }

    return {quantity, price}
}

export default fetchDataFromLS