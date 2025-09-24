const showPopUp = (opration, id) => {

    let popUp  = document.createElement('div')
    popUp.classList.add('popUp')

    popUp.innerHTML = `Product with ID ${id} has been ${opration}`

    document.body.appendChild(popUp)

    setTimeout(function(){
        popUp.remove()
    },2000)

}

export default showPopUp