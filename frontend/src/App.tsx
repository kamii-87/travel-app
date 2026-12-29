import { useEffect, useState } from 'react'

function App() {
  const [status, setStatus] = useState('確認中...')

  useEffect(() => {
    fetch('/api/health')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('つながりません'))
  }, [])

  return (
    <main>
      <h1>旅行アプリ</h1>
      <p>API: {status}</p>
    </main>
  )
}

export default App