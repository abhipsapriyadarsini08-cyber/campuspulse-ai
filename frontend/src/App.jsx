import { useEffect, useState } from 'react'
import { Activity } from 'lucide-react'
import './App.css'

function App() {
  const [status, setStatus] = useState('Checking backend...')

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setStatus(`Backend connected: ${data.status}`))
      .catch(() => setStatus('Backend not reachable. Is it running on port 8000?'))
  }, [])

  return (
    <main className="app">
      <h1>CampusPulse AI</h1>
      <p className="tagline">Your college notices, understood in seconds.</p>
      <div className="status">
        <Activity size={18} />
        <span>{status}</span>
      </div>
    </main>
  )
}

export default App