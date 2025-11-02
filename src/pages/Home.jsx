import React, {useState, useEffect} from 'react'
import { Link } from 'react-router-dom'

const API = "https://jsonplaceholder.typicode.com/users"
function Home() {
    const [box, setBox] = useState(2)
    const [title, setTitle] = useState("")
    const [list, setList] = useState([])

    async function getUser() {
        try {
            const res = await fetch(API)
            const data = await res.json()

            console.log(data);
            setList(data)
            
        } catch (error) {
            console.log(error);
        }
    }

    // getUser()

    useEffect(() => {
        getUser()
    }, [])
  return (
    <div>
      Home
      <h1>{box}</h1>
      <button onClick={() => setBox(box+1)}>Add</button>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />

      <div>{title}</div>

      {
        list.map((item) => (
            <div key={item.id}>
                <h4>{item.name}</h4>
                <h2>{item.phone}</h2>
            </div>
        ))
      }
    </div>
  )
}

export default Home
