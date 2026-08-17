import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Authorize from './pages/Authorize'
import Control from './pages/Control'
import Threads from './pages/Threads'

function App() {
  const [threads, setThreads] = useState([])

  const handleAddThread = (newThread) => {
    setThreads((prev) => [newThread, ...prev])
  }

  const handleDeleteThread = (id) => {
    setThreads((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/authorize" replace />} />
      <Route path="/authorize" element={<Authorize />} />
      <Route 
        path="/threads" 
        element={
          <Threads 
            threads={threads} 
            onDeleteThread={handleDeleteThread} 
          />
        } 
      />
      <Route 
        path="/control" 
        element={
          <Control 
            threads={threads} 
            onAddThread={handleAddThread} 
            onDeleteThread={handleDeleteThread} 
          />
        } 
      />
    </Routes>
  )
}

export default App