import React, { useState, useEffect } from 'react'
import axios from 'axios'

const API = "https://dummyjson.com/recipes"

function About() {
  const[list,setList] = useState([])

  async function getProduct() {
    try {
      const res = await axios.get(API)
      console.log(res);
      setList(res.data.recipes)

    } catch (error) {
      console.log(error);
      
    }
  }

  useEffect(() => {
    getProduct()
  }, [])
  return (
    <div>
      About

      {
        list.map((item) => (
          <div className='container' key={item.id}>
            <img src={item.image} alt="" />
            <h4>{item.name}</h4>
          </div>
        ))
      }
    </div>
  )
}

export default About
