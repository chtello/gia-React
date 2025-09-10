function ej7() {
    const objetos = [
        { item: "botella", precio: "$30" },
        { item: "telefono", precio: "$200" },
        { item: "computadora", precio: "$1200" },
        { item: "escritorio", precio: "$300" },
        { item: "almoada", precio: "$30" },
    ];
    return (
        <>
        <div>
            <h2>objetos</h2>
            <ul>
                {objetos.map((objeto, i) => (
                    <li key={i}>
                        {objeto.item} - {objeto.precio}
                    </li>
                ))}
            </ul>
        </div>
        </>
    );
}
export default ej7