export default function FilterBar({
  isAdmin,
  searchQuery,
  setSearchQuery,
  categories,
  selectedCategory,
  setSelectedCategory,
  foodType,
  setFoodType,
  onAddProduct, // <-- add this prop
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-stone-100 rounded-lg shadow">
      
      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search food..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="flex-1 px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
      />

      {/* Veg/Non-Veg Filter */}
      <select
        onChange={(e) => setFoodType(e.target.value)}
        className="px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        value={foodType}
      >
        <option value="">All</option>
        <option value="veg">Veg</option>
        <option value="nonveg">Non-Veg</option>
      </select>

      {/* Category Filter */}
      <select
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        value={selectedCategory}
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* Add Product Button (Admin Only) */}
      {isAdmin && (
        <button
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          onClick={onAddProduct}
        >
          + Add Product
        </button>
      )}
    </div>
  );
}