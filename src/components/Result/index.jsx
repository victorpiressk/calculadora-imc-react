const Result = ({ clicked, imc, getIMCCategory }) => {
    if (!clicked) return null

    if (imc === null) {
        return <p>Por favor, insira valores maiores que 0.</p>
    }

    return (
        <>
            <p>
                <b>Seu IMC é:</b> {imc} kg/m²
            </p>
            <p>
                <b>Classificação:</b> {getIMCCategory(imc)}
            </p>
        </>
    )
}

export default Result