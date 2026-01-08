import React from 'react'
import Card from './Components/card.jsx'

const App = () => {
  return (
    <div className="parent">
      {/* <div className="card">
        <img src="https://plus.unsplash.com/premium_photo-1766436244055-00eb9041f9ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D" alt="UR IMG" />
        <h1>Hello Iam a Card</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
      </div> */}
       {/* <div className="card">
        <img src="https://plus.unsplash.com/premium_photo-1766436244055-00eb9041f9ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D" alt="UR IMG" />
        <h1>Hello Iam a Card</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
      </div>
       <div className="card">
        <img src="https://plus.unsplash.com/premium_photo-1766436244055-00eb9041f9ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D" alt="UR IMG" />
        <h1>Hello Iam a Card</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
      </div>
       <div className="card">
        <img src="https://plus.unsplash.com/premium_photo-1766436244055-00eb9041f9ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D" alt="UR IMG" />
        <h1>Hello Iam a Card</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
      </div>
       <div className="card">
        <img src="https://plus.unsplash.com/premium_photo-1766436244055-00eb9041f9ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D" alt="UR IMG" />
        <h1>Hello Iam a Card</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
      </div>
       <div className="card">
        <img src="https://plus.unsplash.com/premium_photo-1766436244055-00eb9041f9ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D" alt="UR IMG" />
        <h1>Hello Iam a Card</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
      </div>
       <div className="card">
        <img src="https://images.unsplash.com/photo-1766512433799-3dbbb38130d3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1NXx8fGVufDB8fHx8fA%3D%3D" alt="UR IMG" />
        <h1>Hello Iam a Card</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
      </div> */}

         <Card user='Jyotiranjan' age={22} img='https://images.unsplash.com/photo-1766512433799-3dbbb38130d3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1NXx8fGVufDB8fHx8fA%3D%3D'/>     {/* Passing prop 'user' to Card component  */}
        <Card user='Subham' age={25}img='https://plus.unsplash.com/premium_photo-1766436244055-00eb9041f9ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D'/> 
    </div>
  )
}

export default App
