import { useState } from 'react'

function App() {
  const [message, setMessage] = useState('')

  const checkBackend = async () => {
    try {
      const response = await fetch('https://askmynotes-5eyu.onrender.com')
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