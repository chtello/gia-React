import { useState } from 'react'

function ej3() {
    const [val, setVal] = useState(0)
    return (
        <>
            <div>
                <input type="number" value={val} onChange={(e)=>setVal(e.target.value)}/>
                <p>Duplicado es: {val*2}</p>
            </div>
        </>
    );
}

export default ej3