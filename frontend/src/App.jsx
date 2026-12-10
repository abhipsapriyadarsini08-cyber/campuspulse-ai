import { useState } from 'react'
import { Upload } from 'lucide-react'
import Chat from './components/Chat'
import ResultCards from './components/ResultCards'
import './App.css'
import { API_BASE } from './config'

function App() {
  const [notice, setNotice] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleUpload(event) {
    const file = event.target.files[0]
    if (!file) return

    setError('')
    setNotice(null)
    setLoading(true)

    const formData = new FormData()
    formData.append('file', file)

    try {
     const res = await fetch(`${API_BASE}/api/upload`, { method: 'POST', body: formData })
      const data = await res.json()
      if (!res.ok) {
        setError(data.detail || 'Upload failed.')
        return
      }
      setNotice(data)
    } catch {
      setError('Backend not reachable. Is it running on port 8000?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="app">
      <header className="header">
        <h1>CampusPulse AI</h1>
        <p className="tagline">Your college notices, understood in seconds.</p>
      </header>

      <label className="upload">
        <Upload size={20} />
        <span>
          {loading
            ? 'Analyzing notice...'
            : notice
              ? 'Upload another PDF'
              : 'Upload a college notice (PDF)'}
        </span>
        <input
          type="file"
          accept="application/pdf"
          onChange={handleUpload}
          disabled={loading}
          hidden
        />
      </label>

      {error && <p className="error">{error}</p>}

      {notice && (
        <>
          <h2 className="filename">{notice.filename}</h2>
          <div className="dashboard">
            <ResultCards analysis={notice.analysis} />
            <section className="panel">
              <Chat noticeText={notice.text} />
            </section>
          </div>
        </>
      )}
    </main>
  )
}

export default App