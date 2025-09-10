function ej6() {
    const nombres = ["Juan","Messi","Matias","Esteban"];
    return (
        <>
            <div>
                <h2>nombres</h2>
                <ul>
                    {nombres.map((nombre, i) => (
                        <li key={i}>{nombre}</li>
                    ))}
                </ul>
            </div>
        </>
    );
}
export default ej6