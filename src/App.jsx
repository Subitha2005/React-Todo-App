import React from 'react'
import './index.css'
import Todo from './components/Todo.jsx'
const App = () => {
  return (
    <div className='bg-stone-900 grid py-4  min-h-screen'>
      <Todo />
    </div>
  )
}

export default App