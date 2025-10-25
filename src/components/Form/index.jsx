import './Form.module.css'

const Form = ({ setHeight, setWeight, handleCalculate }) => (
    <>
        <h1>Caculadora IMC</h1>
        <div className="input-group">
            <input type="number" placeholder='Digite sua altura' onChange={e => setHeight(Number(e.target.value))}/>
            <input type="number" placeholder='Digite seu peso' onChange={e => setWeight(Number(e.target.value))} />
        </div>
        <button onClick={handleCalculate} type="button">Calcular</button>
    </>
)

export default Form