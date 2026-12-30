
import { useState } from 'react'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react';

function App() {
  const [jokes, setJokes ]  = useState([]);
 
  useEffect(() => {
    axios.get('/api/jokes')
    .then((Response) => {
      setJokes(Response.data)
    }
  )
    .catch((error) => {
      console.log(error)
    }
  )
  }
)

  return (
    <>
    <h1>Hello Mohit Bhai</h1>
    <p>Jokes : {jokes.length}</p>
     
    {
      jokes.map((jokes,index) => (
        <div key={jokes.id}>
          <h3>{jokes.title}</h3>
          <p>{jokes.content}</p>
        </div>
      ))
    }

    </>
  )
}

export default App
