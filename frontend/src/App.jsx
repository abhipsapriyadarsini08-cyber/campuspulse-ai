import { useState } from 'react'
import { Activity } from 'lucide-react'
import Chat from './components/Chat'
import './App.css'

function App() {
  const [notice, setNotice] = useState(null)
  const [error, setError] = useState('')

  async function handleUpload(event) {
    const file = event.target.files[0]
    if (!file) return

    setError('')
    setNotice(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (!res.ok) {
        setError(data.detail || 'Upload failed.')
        return
      }
      setNotice(data)
    } catch {
      setError('Backend not reachable. Is it running on port 8000?')
    }
  }

  return (
    <main className="app">
      <h1>CampusPulse AI</h1>
      <p className="tagline">Your college notices, understood in seconds.</p>

      <label className="upload">
        <Activity size={18} />
        <span>{notice ? 'Upload another PDF' : 'Upload a college notice (PDF)'}</span>
        <input type="file" accept="application/pdf" onChange={handleUpload} hidden />
      </label>

      {error && <p className="error">{error}</p>}

      {notice && (
        <section className="results">
          <h2>{notice.filename}</h2>
          <p>{notice.analysis.summary}</p>
          <Chat noticeText={notice.text} />
        </section>
      )}
    </main>
  )
}

export default App