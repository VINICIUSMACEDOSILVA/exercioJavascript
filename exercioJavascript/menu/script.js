//menu hamburguer

let menu = document.getElementById("menu")
let iconeBarras = document.getElementById("icone-barras")
let iconeX = document.getElementById("icone-x")
let sombra = document.getElementById("sombra")

function abreFechaMenu(){
    if (window.getComputedStyle(menu).right == "-210px"){
        menu.style.right = "0"
        iconeX.style.display = "inline"
        iconeBarras.style.display = "none"
        sombra.style.right = "0"
    } 
    else{
        menu.style.right = "-210px"
        iconeX.style.display = "none"
        iconeBarras.style.display = "inline"
        sombra.style.right = "-101vw"
    }

}

onresize = () => {
    if (window.getComputedStyle(menu).right == "-210px"){
        //Mostra icone X
        iconeX.style.display = "none"
    } else{
        //Esconde icone barras
        iconeBarras.style.display = "inline"
    }
}

function myFunction(imgs) {
  // Get the expanded image
  var expandImg = document.getElementById("expandedImg");
  // Get the image text
  var imgText = document.getElementById("imgtext");
  // Use the same src in the expanded image as the image being clicked on from the grid
  expandImg.src = imgs.src;
  // Use the value of the alt attribute of the clickable image as text inside the expanded image
  imgText.innerHTML = imgs.alt;
  // Show the container element (hidden with CSS)
  expandImg.parentElement.style.display = "block";
}