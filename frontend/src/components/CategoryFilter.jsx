function CategoryFilter({ selectedCategory, setSelectedCategory }) {
  const categories = ['All', 'Burger', 'Pizza', 'Biryani', 'Starters', 'Snacks', 'Drinks', 'Dessert'];
  return <div className="category-container">{categories.map(category => <button type="button" key={category} className={selectedCategory === category ? 'category-button-active' : 'category-button'} onClick={() => setSelectedCategory(category)}>{category}</button>)}</div>;
}
export default CategoryFilter;
