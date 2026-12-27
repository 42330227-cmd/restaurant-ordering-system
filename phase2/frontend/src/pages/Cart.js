import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {api} from '../api';
function Cart({ user,cart, removeFromCart, changeQuantity, clearCart }) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  // reduce() calculates the total price of all cart items.
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  async function placeOrder(){
    setBusy(true);setError('');
    try{
      const result=await api('orders',{items:cart.map(({id,quantity})=>({id,quantity})),total:Math.round(total*100)});
      setOrderPlaced(result.id);clearCart();
    }catch(e){setError(e.message);}
    finally{setBusy(false);}
  }
  return <main className="section"><p className="eyebrow">YOUR SELECTION</p><h1>Shopping Cart</h1>
    {error && <p role="alert">{error}</p>}
    {orderPlaced && !cart.length && <p className="success">Order #{orderPlaced} received for pickup.</p>}
    {cart.length === 0 ? <><p>Your cart is empty.</p><Link className="btn" to="/menu">Browse Menu</Link></> : <><div className="cart-items">{cart.map(item => <article className="cart-item" key={item.id}><img src={item.image} alt={item.name} /><div><h3>{item.name}</h3><p>${item.price.toFixed(2)} each</p><button disabled={busy} onClick={() => changeQuantity(item.id, -1)}>−</button> <strong>{item.quantity}</strong> <button disabled={busy} onClick={() => changeQuantity(item.id, 1)}>+</button></div><button disabled={busy} className="remove" onClick={() => removeFromCart(item.id)}>Remove</button></article>)}</div><div className="total"><h2>Total: ${total.toFixed(2)}</h2>{user?<button className="btn" disabled={busy} onClick={placeOrder}>Place pickup order</button>:<Link className="btn" to="/login" state={{cart:true}}>Log in to order</Link>}</div></>}
  </main>;
}
export default Cart;
