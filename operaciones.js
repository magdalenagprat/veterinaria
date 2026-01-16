const fs = require("fs")

const registrar = (nombre, edad, tipo, color, enfermedad) => {

    const cita = {
        nombre: nombre,
        edad: edad,
        tipo: tipo,
        color: color,
        enfermedad: enfermedad
    }

    const citas = JSON.parse(fs.readFileSync("citas.json", "utf-8"))

    citas.push(cita)

    fs.writeFileSync("citas.json", JSON.stringify(citas, null, 2))
}

const leer = () => {
    const citas = fs.readFileSync("citas.json", "utf-8")
    JSON.parse(citas).forEach(cita => {
        console.log(cita)
    });
}

module.exports = { registrar, leer }