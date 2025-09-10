import { useState } from 'react'

function ej1() {
    const [cont, setCont] = useState(0)
    return (
        <>
        <div>
        <p>Contador: {cont}</p>
        <button onClick={() => setCont((count) => count + 1)}>Mas</button>
        <button onClick={() => setCont((count) => count - 1)}>Menos</button>
        </div>
        </>
    );
}

export default ej1