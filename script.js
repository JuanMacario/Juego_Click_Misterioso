const botonesJuego = document.querySelectorAll(".botonJuego")
const reiniciarJuego = document.querySelector('.botonReiniciar')
const contador = document.querySelector('.contadorIntentos')

let generarNumero = 0
let contadorIntentos = 0

const Mensajes = ["Tengo Hambre", "El impostor", "Tengo sueño", "Buena musica", "Ya es tarde", "Ganaste", "Mensaje misterioso", "sospechozo", "XD"];

function definirGanador() {
    const max = 25
    const min = 1
    return Math.floor(Math.random() * (max - min + 1)) + min
}

function definirMensaje() {
    return Math.floor(Math.random() * Mensajes.length);
}

generarNumero = definirGanador()

botonesJuego.forEach(btn => {
    btn.addEventListener("click", (event) => {
        if (btn.id == generarNumero) {
            for (let boton of botonesJuego) {
                if (boton.id == generarNumero) {
                    btn.classList.add('ganador')
                    let indice = definirMensaje()

                    btn.textContent = Mensajes[indice]
                    if (!btn.classList.contains('ganador')) {
                        contadorIntentos++
                        contador.textContent = "Numero de intentos: " + contadorIntentos
                    }

                } else {
                    boton.classList = 'tachar'

                }
            }
        } else {

            if (!btn.classList.contains('tachar')) {
                contadorIntentos++
                contador.textContent = "Numero de intentos: " + contadorIntentos
            }
            btn.classList = 'tachar'
        }
    })
})

reiniciarJuego.addEventListener('click', () => {
    botonesJuego.forEach(btn => {
        if (btn.id == generarNumero) {
            btn.classList.remove('ganador')
            btn.textContent = ''
        } else {
            btn.classList.remove('tachar')
            btn.classList.add('botonJuego')
        }
    })
    generarNumero = definirGanador()
    contadorIntentos = 0
    contador.textContent = "Numero de intentos: " + contadorIntentos
})