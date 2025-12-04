//menu hamburguer

let menu = document.getElementById("menu")
let iconebarras = document.getElementById("icone-barras")
let iconex = document.getElementById("sombra")

function abrefechamenu(){
    if(window.getComputedStyle(menu).right == "-210"){
        menu.style.right = "0"
        iconex.style.display = "inline"
        iconebarras.style.display = "none"
        sombra.style.right = "0"
    } else{
        menu.style.right = "-210"
        menu.style.display = "nome"
        iconebarras.style.display = "inline"
        sombra.style.right = "-101vw"
    } 

}