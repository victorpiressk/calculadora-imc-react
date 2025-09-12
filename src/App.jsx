import { useState } from 'react'
import './App.css'

function App() {
  const [altura, setAltura] = useState(0)
  const [peso, setPeso] = useState(0)
  const [exibeResultado, setExibeResultado] = useState(false)

  const calculaImc = () => {
    const alturaAoQuadrado = altura * altura
    const imc = peso / alturaAoQuadrado

    return imc.toFixed(2)
  }

  return (
    <>
      <h1>Caculadora IMC</h1>
      <p>
        Lembre-se de usar ponto "." no lugar da virgula ","
      </p>
      <div className="card">
        <input type="number" placeholder='Digite sua altura' onChange={e => setAltura(Number(e.target.value))}/>
        <input type="number" placeholder='Digite seu peso' onChange={e => setPeso(Number(e.target.value))} />
      </div>
      <button onClick={() => setExibeResultado(!exibeResultado)} type="button">Calcular</button>
      {exibeResultado && (
        <p>
          <b>Seu IMC é:</b> {calculaImc()} kg/m²
        </p>
      )}
    </>
  )
}

export default App
