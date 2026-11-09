import React from "react";
import { Link } from "react-router-dom";
function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">FRESH • FAST • DELICIOUS</p>
          <h1>
            GOOD FOOD.
            <br />
            <em>GOOD MOOD.</em>
          </h1>
          <p>
            Discover delicious burgers, pizza, sandwiches and more. Pick your
            favorites and order in a few clicks.
          </p>
          <Link to="/menu" className="btn">
            Explore Menu →
          </Link>
        </div>
        <div className="hero-image">
          <img src="/images/home-burger.JPG" alt="Delicious burger" />
        </div>
      </section>
      <section className="section center">
        <p className="eyebrow">WHY CHOOSE US</p>
        <h2>Made with love, served fresh.</h2>
        <div className="features">
          <article>
            🍔<h3>Fresh Ingredients</h3>
            <p>Simple, tasty food prepared with care.</p>
          </article>
          <article>
            ⚡<h3>Easy Ordering</h3>
            <p>Choose your meal and add it to your cart.</p>
          </article>
          <article>
            ❤️<h3>Great Experience</h3>
            <p>A friendly restaurant for everyone.</p>
          </article>
        </div>
      </section>
    </>
  );
}
export default Home;
