import { useState } from 'react'
function ej2() {
    const [text, setText] = useState("")
    const [most, setMost] = useState("")
    return (
        <>
        <div>
        <input placeholder="Escribe" type="text" value={text} onChange={(e)=> setText(e.target.value)}/>
        <button onClick={() => setMost(text) }>
        <p>mostrar</p>
        </button>
        <p>{most}</p>
        </div>
        </>
    );
}
export default ej2