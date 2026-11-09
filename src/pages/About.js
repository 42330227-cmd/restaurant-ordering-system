import React from "react";
function About() {
  return (
    <main className="section about">
      <div>
        <p className="eyebrow">OUR STORY</p>
        <h1>About Urban Bites</h1>
        <p>
          Urban Bites is a sample restaurant ordering website built as a React
          frontend project. It helps visitors explore meals, search categories
          and create a demo order.
        </p>
        <p>
          Our goal is a clean, responsive and easy-to-use ordering experience.
        </p>
      </div>
      <img src="/images/restaurant-interior.JPG" alt="Restaurant interior" />
    </main>
  );
}
export default About;
