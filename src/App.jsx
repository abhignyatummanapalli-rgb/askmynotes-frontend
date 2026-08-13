import { useState } from 'react'

function App() {
  const [message, setMessage] = useState('')

  const checkBackend = async () => {
    try {
      const response = await fetch('http://localhost:8000')
      const data = await response.text()
      setMessage(data)
    } catch (error) {
      setMessage('Backend connection failed')
      console.error(error)
    }
  }

  return (
    <div>
      <h1>AskMyNotes</h1>

      <button onClick={checkBackend}>
        Check Backend
      </button>

      <p>{message}</p>
    </div>
  )
}

export default App