import React from 'react';
import { Link } from 'react-router-dom';
function NavBar({ cartCount,user,logout }) {
  return <header className="nav"><Link to="/" className="brand">URBAN<span>BITES</span></Link>
    <nav><Link to="/">Home</Link><Link to="/menu">Menu</Link><Link to="/services">Services</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link>{user?.role==='admin'?<Link className="cart-link" to="/admin">Dashboard</Link>:<Link to="/cart" className="cart-link">Cart ({cartCount})</Link>}
    {user?<button className="logout" onClick={logout}>Log out</button>:<Link to="/login">Log in / Sign up</Link>}</nav>
  </header>;
}
export default NavBar;
