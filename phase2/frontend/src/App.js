import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import {api} from './api';
import Admin from './pages/Admin';
import Login from './pages/Login';
import {Navigate} from 'react-router-dom';
import './styles/account.css';
const menuOnly = process.env.REACT_APP_MENU_ONLY === 'true';
function App() {
  const [user,setUser]=useState(undefined);
  const [clientId,setClientId]=useState('');
  React.useEffect(()=>{if(menuOnly)return;api('session').then(data=>{setClientId(data.clientId);setUser(data.user);}).catch(()=>setUser(null));},[]);
  async function logout(){
    try{await api('logout',{});setUser(null);setCart([]);}
    catch(e){window.alert(e.message);}
  }
  const [cart, setCart] = useState([]); // Stores all cart items
  function addToCart(food) {
    const existing = cart.find(item => item.id === food.id);
    if (existing) { setCart(cart.map(item => item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item)); }
    else { setCart([...cart, { ...food, quantity: 1 }]); }
  }
  function removeFromCart(id) { setCart(cart.filter(item => item.id !== id)); }
  function changeQuantity(id, amount) { setCart(cart.map(item => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter(item => item.quantity > 0)); }
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (menuOnly) return <Router>
    <header className="nav"><a className="brand" href="/">URBAN<span>BITES</span></a>
      <nav><a href="/">Home</a><a href="/menu">Menu</a><a href="/about">About</a></nav>
    </header>
    <div style={{padding:'12px',textAlign:'center',background:'#ffe6c6'}}>Menu preview ? Online ordering, sign-in and messaging are unavailable.</div>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/menu" element={<Menu/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="*" element={<Navigate to="/menu" replace/>}/>
    </Routes>
  </Router>;
  return <Router><NavBar user={user} logout={logout} cartCount={cartCount} /><Routes>
    <Route path="/login" element={<Login clientId={clientId} onLogin={setUser}/>}/>
    <Route path="/admin" element={user===undefined?null:user?.role==='admin'?<Admin/>:<Navigate to={user?'/menu':'/login'} replace/>}/>
    <Route path="/" element={<Home />} />
    <Route path="/menu" element={<Menu addToCart={user?.role==='admin'?null:addToCart} />} />
    <Route path="/cart" element={<Cart user={user} cart={cart} removeFromCart={removeFromCart} changeQuantity={changeQuantity} clearCart={() => setCart([])} />} />
    <Route path="/services" element={<Services />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
  </Routes><Footer /></Router>;
}
export default App;
