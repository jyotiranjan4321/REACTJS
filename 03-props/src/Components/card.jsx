import React from 'react'

const card = (props) => {
  console.log(props);
  console.log(props.user, props.age);  // To see the passed props in console also we can write like props.user to access specific properties
  return (
    <div>
      <div className="card">
        {/* <img src="https://plus.unsplash.com/premium_photo-1766436244055-00eb9041f9ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D" alt="UR IMG" /> */}
        <img src={props.img} alt="" />
        <h1>{props.user}{props.age}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
      </div>
    </div>
  )
}

export default card
