export default function FilterBar({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="flex gap-3 flex-wrap justify-center my-4">
      <button 
        className={`px-4 py-2 rounded ${selectedCategory === "All" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
        onClick={() => setSelectedCategory("All")}
      >
        All
      </button>
      {categories.map((cat) => (
        <button 
          key={cat}
          className={`px-4 py-2 rounded ${selectedCategory === cat ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          onClick={() => setSelectedCategory(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
