
import './App.css'
import { useState } from 'react'
import BillInput from './components/BillInput'
import FinalBill from './components/FinalBill'
import Tip from './components/Tip'
const tipOptions = [
  {
    text: 'Dissatisfied(0%)',
    tipPercentage: 0
  },
  {
    text: 'It was ok(5%)',
    tipPercentage: 5
  },
  {
    text: 'It was good (10%)',
    tipPercentage: 10
  },
  {
    text: 'Absolutely amazing! (20%)',
    tipPercentage: 20
  }

]
function App() {
  const [bill, setBill] = useState(null)
  const [tip1Percentage, setTip1Percentage] = useState(0)
  const [tip2Percentage, setTip2Percentage] = useState(0)

  function handleReset() {
    setBill('')
    setTip1Percentage(0)
    setTip2Percentage(0)
  }
  return (
    <div>
      <h1>Tip Calculator</h1>
      <BillInput bill={bill} onBillChange={setBill} />
      <Tip label='How did you like the service?' tipOptions={tipOptions} tip={tip1Percentage} onTipPercentageChange={setTip1Percentage} />
      <Tip label='How did your friend like the service?' tipOptions={tipOptions} tip={tip2Percentage} onTipPercentageChange={setTip2Percentage} />
      {bill > 0 && <><FinalBill bill={bill} firstTip={tip1Percentage} secondTip={tip2Percentage} />
        <div>
          <button onClick={handleReset}>Reset</button>
        </div>
      </>
      }
    </div>
  )
}

export default App
