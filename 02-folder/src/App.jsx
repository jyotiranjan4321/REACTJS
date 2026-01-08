
// import './App.css'
import React from 'react'
import Card from './components/card.jsx'
import navbar from './components/navbar.jsx'

const App = () => {
  return (
    <div>
      <div className='card'>
       <h1>Hello Vite + React!</h1> 
       <p>Lorem ipsum dolor sit amat consectetur adipisicing elit. Est, unde.</p>
      </div>
        <Card />      {/*or we can write like{card()}} */}
        {navbar()}
          {navbar()}
    </div>
  )
}

export default App
