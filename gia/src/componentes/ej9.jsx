import { useState } from "react";

function ej9() {
    const frutas = ["Manzana","Pera","Frutilla","Banana","Duazno","Tomate"];
    const [text, setText] = useState("");
    const frutasFiltradas = frutas.filter(fruta =>
        fruta.toLowerCase().includes(text.toLowerCase())
    );
    return (
        <>
            <div>
                <input type="text" placeholder="Escribe qué fruta buscas" value={text} onChange={(e) => setText(e.target.value)}/>
                <ul>
                    {frutasFiltradas.map((fruta, i) => (
                        <li key={i}>{fruta}</li>
                    ))}
                </ul>
            </div>
        </>
    );
}
export default ej9;