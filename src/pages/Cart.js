import React, { useState } from "react";
import { Link } from "react-router-dom";

function Cart({ cart, removeFromCart, changeQuantity, clearCart }) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].price * cart[i].quantity;
  }

  function placeOrder() {
    setOrderPlaced(true);
    clearCart();
  }

  return (
    <main className="section">
      {orderPlaced ? (
        <p className="success" role="status">
          Order submitted successfully!
        </p>
      ) : (
        <>
          <p className="eyebrow">YOUR SELECTION</p>
          <h1>Shopping Cart</h1>
          {cart.length === 0 ? (
            <div>
              <p>Your cart is empty.</p>
              <Link className="btn" to="/menu">
                Browse Menu
              </Link>
            </div>
          ) : (
            <div>
              <div className="cart-items">
                {cart.map((item) => (
                  <article className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <h3>{item.name}</h3>
                      <p>${item.price.toFixed(2)} each</p>
                      <button
                        aria-label={"Decrease " + item.name}
                        onClick={() => changeQuantity(item.id, -1)}
                      >
                        -
                      </button>
                      <strong> {item.quantity} </strong>
                      <button
                        aria-label={"Increase " + item.name}
                        onClick={() => changeQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="remove"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </article>
                ))}
              </div>
              <div className="total">
                <h2>Total: ${total.toFixed(2)}</h2>
                <button className="btn" onClick={placeOrder}>
                  Place Demo Order
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </main>
  );
}
export default Cart;
