import React from "react";
function Services() {
  return (
    <main className="section center">
      <p className="eyebrow">WHAT WE OFFER</p>
      <h1>Our Services</h1>
      <div className="features">
        <article>
          🛒<h3>Online Ordering</h3>
          <p>Browse the menu and add meals to your cart.</p>
        </article>
        <article>
          🥡<h3>Takeaway</h3>
          <p>Plan a convenient pickup order.</p>
        </article>
        <article>
          🚗<h3>Delivery</h3>
          <p>Explore our delivery service concept.</p>
        </article>
      </div>
      <p className="muted">
        This Phase 1 project is a frontend demonstration. Delivery and payment
        are not connected to a real service.
      </p>
    </main>
  );
}
export default Services;
