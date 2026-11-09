# Urban Bites
## Restaurant Ordering System
CSCI426 - Project Phase 1

Student name(s): ____________________
Student ID(s): ____________________
Section / Instructor: ____________________

## Abstract
Urban Bites is a frontend restaurant ordering application developed for CSCI426 Project Phase 1. Customers can browse an eight-item menu, search and filter meals, add items to a cart, change quantities and calculate a total. The application also includes informational pages and a contact form. It demonstrates React components, props, routing, state and event handling. Orders and contact messages are simulated within the browser; no payment, email or restaurant service is connected.

## System design
The user interface contains six routed pages: Home, About, Services, Contact, Menu and Cart. App.js owns the cart state and passes data and callback functions to the navigation bar, Menu and Cart. Menu.js reads a static array from foods.js, filters it using the selected category and search text, and renders cards using map(). Cart.js receives the selected foods and renders quantities, removal controls and the total.

## Data and state
A food record has id, name, category, price and image. A cart record adds quantity. Contact form state contains name, email and message. State updates cause React to render the new interface. Navigating between pages preserves the shared cart in App.js. Refreshing the browser resets it. The order confirmation is local to the Cart page and resets when that page is left.

## User flow
Home > Menu > search or choose a category > Add to Cart > Cart > adjust quantity or remove > Place Demo Order > Submitted status. The Contact form validates required fields and email format, then displays a demonstration acknowledgment.

## Technologies used
React 18, React DOM, React Router 6, JavaScript, JSX, HTML, CSS and Create React App tooling. Components and props follow Week 2; routing follows Week 3; useState and events follow Week 4; forms, callbacks, map(), filter() and push() follow Week 5. Ordinary JavaScript loops and arithmetic calculate quantities and totals. Basic string search and price formatting support the menu. CSS grid, flex and media queries provide responsive layouts.

## Assets and responsiveness
Ten local PNG filenames are defined in IMAGE_GUIDE.md. Two images appear on Home and About; eight food photographs appear in Menu and are reused in Cart. All files are in public/images. Labelled placeholders are supplied for replacement with the student's chosen photos. CSS changes the menu from four columns to two and then one, stacks the hero and About layout on smaller screens, and allows navigation links to wrap.

## Scope and remaining submission work
This phase is a frontend demonstration. It does not save orders permanently, authenticate customers or connect to a database. Before submission, the student must replace the image placeholders, fill in their identity, capture actual UI screenshots for README.md, create real Git commits, push to GitHub and deploy the frontend. GitHub and deployment URLs must be added to README.md. No repository, commit history or live deployment is included in this archive.

## Key code snippets
### src/App.js - cart state and removal
```jsx
const [cart, setCart] = useState([]);
function removeFromCart(id) {
  const updatedCart = cart.filter(item => item.id !== id);
  setCart(updatedCart);
}
```
### src/pages/Contact.js - controlled inputs
```jsx
const [form, setForm] = useState({
  name: "", email: "", message: ""
});
function handleChange(e) {
  const name = e.target.name;
  const value = e.target.value;
  setForm({ ...form, [name]: value });
}
```
