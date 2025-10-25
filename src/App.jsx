import { useState } from 'react'
import Form from './components/Form'
import Result from './components/Result'

function App() {
  const [height, setHeight] = useState(0)
  const [weight, setWeight] = useState(0)
  const [imc, setImc] = useState(null)
  const [clicked, setClicked] = useState(false)

  const calculateIMC = () => {
    return Number((weight / (height * height)).toFixed(2))
  }

  const getIMCCategory = (imc) => {
    if (imc < 18.5) return "Abaixo do peso"
    if (imc < 24.9) return "Peso normal"
    if (imc < 29.9) return "Sobrepeso"
    if (imc < 34.9) return "Obesidade grau I"
    if (imc < 39.9) return "Obesidade grau II"
    return "Obesidade grau III"
  }

  const handleCalculate = () => {
    setClicked(true)

    if (height <= 0 || weight <= 0) {
      setImc(null)
      return
    }

    const result = calculateIMC();
    setImc(result);
  }

  return (
    <>
      <Form 
        setHeight={setHeight}
        setWeight={setWeight}
        handleCalculate={handleCalculate}
      />
      <Result 
        clicked={clicked}
        imc={imc}
        getIMCCategory={getIMCCategory}
      />
    </>
  )
}

export default App
