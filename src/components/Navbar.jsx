import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="nav">
        <h3>
          <Link to="/">React Router</Link>
        </h3>
        <div className="nav2">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/products">Products</Link>
        </div>
    </div>
  )
}

export default Navbar
