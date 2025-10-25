import styles from './Form.module.css'

const Form = ({ setHeight, setWeight, handleCalculate }) => (
    <div className="container">
        <form className={styles.form}>
            <h1>Caculadora IMC</h1>
            <div className={styles['input-group']}>
                <input 
                    type="number"
                    placeholder='Digite sua altura'
                    onChange={e => setHeight(Number(e.target.value))}
                />
                <input
                    type="number"
                    placeholder='Digite seu peso'
                    onChange={e => setWeight(Number(e.target.value))}
                />
            </div>
            <button onClick={handleCalculate} type="button">Calcular</button>
        </form>
    </div>
)

export default Form