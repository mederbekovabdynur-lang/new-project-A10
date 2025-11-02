import React from 'react'
import { Link } from 'react-router-dom'
import { FaRegHeart } from "react-icons/fa";
import { RxAvatar } from "react-icons/rx";
import { SlBasket } from "react-icons/sl";
import './Header.css'
function Header() {
  return (
    <div className='header'>
      Header
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/service">Service</Link>
      <FaRegHeart className='heard' />
      <SlBasket className='basket' />
      <RxAvatar className='avatar' />
    </div>
  )
}

export default Header
