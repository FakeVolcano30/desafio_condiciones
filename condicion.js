        //imagen interactiva
const imagen = document.getElementById("imagen");
imagen.style.border = '5px solid white';
function cambiarBorde() {
   if (imagen.style.borderColor === 'white') {
    imagen.style.borderColor = "red";
   } else {
    imagen.style.borderColor = 'white';
   }
}   
imagen.addEventListener("click", cambiarBorde);


//Cantidad de stickers
function verificarCantidad() {
    const v1 = Number(document.querySelector('#valor1').value) || 0;
    const v2 = Number(document.querySelector('#valor2').value) || 0;
    const v3 = Number(document.querySelector('#valor3').value) || 0;


    const totalStickers = v1 + v2 + v3;
    const parrafo = document.querySelector('#result');

    if (totalStickers <= 10) {
        parrafo.innerHTML = `Llevas ${totalStickers} stickers`;
    } else {
        parrafo.innerHTML = "Llevas demasiados stickers";
    }
}




//funcion para verificar el password
function verificarPassword() {
            const v1 = document.querySelector('#cr1').value;
            const v2 = document.querySelector('#cr2').value;
            const v3 = document.querySelector('#cr3').value;
            
            
            const passwordStr = v1 + v2 + v3;
            
            const parrafo = document.querySelector('#resultado');

            if (passwordStr === '911') {
                parrafo.innerHTML = "password 1 es correcto";
            
            } else if (passwordStr === '714') {
                parrafo.innerHTML = "password 2 es correcto";
            } else {    
                parrafo.innerHTML = "password incorrecto";
            }
        }


