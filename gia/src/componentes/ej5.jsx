import { useState } from "react";

function ej5() {
    const [text, setText] = useState("");
    const manejarEnvio = (e) => {
        e.preventDefault(); 
        if (text.trim() === "") {
            alert("Escribe contenido");
        } else {
            alert(`${text}`);
        }
    };
    return (
        <form onSubmit={manejarEnvio}>
            <input type="text" placeholder="" value={text} onChange={(e) => setText(e.target.value)}/>
            <button type="submit">Aletrar </button>
        </form>
    );
}
export default ej5;