const fs = require("fs")
const { registrar, leer } = require("./operaciones.js")

// Vemos si existe el archivo primero, si no existe lo crea (arreglo vacío)
if (!fs.existsSync("citas.json")) {
    fs.writeFileSync("citas.json", "[]")
}

const argumentos = process.argv.slice(3)
const nombre = argumentos[0]
const edad = argumentos[1]
const tipo = argumentos[2]
const color = argumentos[3]
const enfermedad = argumentos[4]

const comando = process.argv[2]

if (comando === "registrar") {
    registrar(nombre, edad, tipo, color, enfermedad)
}

if (comando === "leer") {
    leer()
}
