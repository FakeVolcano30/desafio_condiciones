function verificarPassword() {
            const v1 = document.querySelector('#valor1').value;
            const v2 = document.querySelector('#valor2').value;
            const v3 = document.querySelector('#valor3').value;
            
            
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