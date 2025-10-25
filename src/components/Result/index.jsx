import styles from './Result.module.css'

const Result = ({ clicked, imc, getIMCCategory }) => {
    if (!clicked) return null

    if (imc === null) {
        return (
            <div className="container">
                <div className={styles.result}>
                    <p>Por favor, insira valores maiores que 0.</p>
                </div>
            </div>
        )
    }

    return (
        <div className="container">
            <div className={styles.result}>
                <p>
                    <b>Seu IMC é:</b> {imc} kg/m²
                </p>
                <p>
                    <b>Classificação:</b> {getIMCCategory(imc)}
                </p>
            </div>
        </div>
    )
}

export default Result