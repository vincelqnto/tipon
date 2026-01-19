import { useState, useEffect } from 'react'
import './App.css'

const API = import.meta.env.DEV ? 'http://localhost:5000' : ''

function useCountAnimation(targetValue) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (targetValue === display) return

    const start = display
    const end = targetValue
    const duration = 600 // ms
    const steps = 60
    const stepDuration = duration / steps
    const increment = (end - start) / steps

    let current = start
    let step = 0

    const interval = setInterval(() => {
      step++
      current = start + increment * step
      if (step >= steps) {
        setDisplay(end)
        clearInterval(interval)
      } else {
        setDisplay(Math.floor(current))
      }
    }, stepDuration)

    return () => clearInterval(interval)
  }, [targetValue, display])

  return display
}

function App() {
  const [money, setMoney] = useState('')

  const [ten, setTen] = useState(0)
  const [twenty, setTwenty] = useState(0)
  const [fifty, setFifty] = useState(0)
  const [hundred, setHundred] = useState(0)

  const animatedTen = useCountAnimation(ten)
  const animatedTwenty = useCountAnimation(twenty)
  const animatedFifty = useCountAnimation(fifty)
  const animatedHundred = useCountAnimation(hundred)

  const [totalAmount, setTotalAmount] = useState(0)
  const animatedTotal = useCountAnimation(totalAmount)

  const handleCalculate = () => {
    const sum = ten + twenty + fifty + hundred
    setTotalAmount(sum)
  }

  async function fetchTotals() {
    try {
      const res = await fetch(`${API}/totals`)
      if (!res.ok) throw new Error('Failed fetching totals')
      const rows = await res.json()
      // reset and populate from server
      setTen(0); setTwenty(0); setFifty(0); setHundred(0)
      rows.forEach(r => {
        const t = Number(r.card_type)
        const total = Number(r.total) || 0
        if (t === 10) setTen(total)
        else if (t === 20) setTwenty(total)
        else if (t === 50) setFifty(total)
        else if (t === 100) setHundred(total)
      })
    } catch (err) {
      // optional: show user-visible error
      console.error('Could not load totals', err)
    }
  }

  useEffect(() => { fetchTotals() }, [])

  const [status, setStatus] = useState('')

  const handleAddMoney = async () => {
    const value = Number(money)
    if (!value || value <= 0) return

    setStatus('Saving...')
    console.debug('CLIENT: sending POST /add-money', { amount: value })

    try {
      const res = await fetch(`${API}/add-money`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: value })
      })

      const body = await res.json().catch(() => ({}))
      console.debug('CLIENT: response', res.status, body)

      if (!res.ok) {
        setStatus(body.message || `Server error (${res.status})`)
        throw new Error(body.message || 'Server error')
      }

      // refresh authoritative totals from server
      await fetchTotals()
      setMoney('')
      setStatus('Saved')
      setTimeout(() => setStatus(''), 1500)
    } catch (err) {
      console.error('Failed to save:', err)
      setStatus(err.message || 'Save failed')
    }
  }

  return (
    <>
      <div className="input">
        <input
          type="number"
          placeholder="Enter your money"
          value={money}
          onChange={(e) => setMoney(e.target.value)}
        />
        <button className="btn" onClick={handleAddMoney}>
          Add
        </button>
      </div>

      {/* CARDS */}
      <div className="container">
        <div className="ten">
          <span className="childten">10</span>
          <p className="card-count">₱{animatedTen}</p>
        </div>

        <div className="twenty">
          <span className="childtwenty">20</span>
          <p className="card-count">₱{animatedTwenty}</p>
        </div>

        <div className="fifty">
          <span className="childfifty">50</span>
          <p className="card-count">₱{animatedFifty}</p>
        </div>

        <div className="hundred">
          <span className="childhundred">100</span>
          <p className="card-count">₱{animatedHundred}</p>
        </div>
      </div>

      <div className="calculateSaving">
        <button className='calculateBtn' onClick={handleCalculate}>Calculate</button>
        <p className="total">Total: <span className='totalAmount'>₱{animatedTotal}</span></p>
      </div>

    </>
  ) 
}

export default App
