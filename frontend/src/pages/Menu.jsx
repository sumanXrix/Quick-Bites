import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import FoodList from '../components/FoodList';

function Menu() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  return <main><section className="menu-page">
    <div className="section-heading"><p className="section-label">Quick Bites Menu</p><h1>Choose Your Favourite Food</h1><p>Fresh food prepared just for you.</p></div>
    <SearchBar search={search} setSearch={setSearch} />
    <CategoryFilter selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
    <FoodList search={search} selectedCategory={selectedCategory} />
  </section></main>;
}
export default Menu;
