import React, { useState } from 'react';
import previewFoods from '../data/foods';
import {api} from '../api';
function Menu({ addToCart }) {
  const [category, setCategory] = useState('All'); // Selected food category
  const [search, setSearch] = useState(''); // Search text
  const [foods,setFoods]=useState([]);
  const [message,setMessage]=useState('Loading menu?');
  React.useEffect(()=>{
    if(process.env.REACT_APP_MENU_ONLY === 'true'){
      setFoods(previewFoods);
      setMessage('');
      return;
    }
    api('foods').then(rows=>{setFoods(rows);setMessage('');}).catch(e=>setMessage(e.message));},[]);
  const categories=['All',...new Set(foods.map(f=>f.category))];
  // filter() shows only matching foods; map() displays food cards.
  const visibleFoods = foods.filter(food =>
    (category === 'All' || food.category === category) &&
    food.name.toLowerCase().includes(search.toLowerCase())
  );
  return <main className="section"><p className="eyebrow">FIND YOUR FAVORITE</p><h1>Our Menu</h1><p>Fresh flavors, simple ordering.</p>
    <input className="search" placeholder="Search food..." value={search} onChange={e => setSearch(e.target.value)} />
    <div className="filters">{categories.map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div>
    <div className="food-grid">{visibleFoods.map(food => <article className="food-card" key={food.id}><img src={food.image} alt={food.name} /><div className="food-content"><small>{food.category}</small><h3>{food.name}</h3><div className="food-bottom"><strong>${food.price.toFixed(2)}</strong>{addToCart && <button className="btn small" onClick={() => addToCart(food)}>+ Add to Cart</button>}</div></div></article>)}</div>
    {visibleFoods.length === 0 && <p>{message || 'No matching foods found.'}</p>}
  </main>;
}
export default Menu;
