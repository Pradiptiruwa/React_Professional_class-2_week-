import './App.css'

import Multiplication from './Components/Multiplication'
import Division from './Components/Division'
import { Addition } from './Components/Addition'
import { Subtraction } from './Components/Subtraction'
import Button from './Components/Button'
import OnChange from './Components/onChange'

function App() {

  return (
    <>
      <Addition number1={10} number2={20} />

      <Subtraction number1={20} number2={10} />

      <Multiplication />

      <Division />

      <Button />

      <OnChange />
    </>
  )
}

export default App