import { useState } from "react";

const opcionesDeColor = [
    { nombre: "celeste", valor: "#40E1D5" },
    { nombre: "Gris", valor: "#333" },
    { nombre: "Lima", valor: "#BFFF00" },
    { nombre: "Cian", valor: "#008B7B" },
    { nombre: "Rosa ", valor: "#FFB5D9" },
];

function ej4() {
    const [color, seleccionarColor] = useState(opcionesDeColor[0].valor);
    const cambiarColor = (e) => {
        seleccionarColor(e.target.value);
    };
    return (
        <div style={{ backgroundColor: color, padding: "2%", borderRadius: "1%" }}>
            <h2>Elige un color</h2>
            <select value={color} onChange={cambiarColor}>
                {opcionesDeColor.map((opcion) => (
                    <option key={opcion.valor} value={opcion.valor}>
                        {opcion.nombre}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default ej4;