import { useState } from "react";

function ej10() {
    const [precio, setPrecio] = useState([107,205,225,589,25]);
    const total = precio.reduce((acumulador, valorActual)=> acumulador + valorActual, 0);
    return (
        <>
            <div>
                <h2>Lista de precios</h2>
                <ul>
                    {precio.map((precio, i) => (
                        <li key={i}>${precio}</li>
                    ))}
                </ul>
                <h3>Total: ${total}</h3>
            </div>
        </>
    );
}
export default ej10