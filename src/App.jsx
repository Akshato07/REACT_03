import React, { useState } from 'react'
import './App.css'
import PersonDemo from './components/PersonDemo';

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ fontSize: '2rem', padding: '2rem' }}>
      <PersonDemo />
    </div>
  )
}

export default App
