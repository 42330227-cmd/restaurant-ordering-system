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
function App() {
  const [user,setUser]=useState(undefined);
  const [clientId,setClientId]=useState('');
  React.useEffect(()=>{api('session').then(data=>{setClientId(data.clientId);setUser(data.user);}).catch(()=>setUser(null));},[]);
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
