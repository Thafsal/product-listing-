import { useState, useEffect } from "react";
import productsData from "./data/products.json";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import SortOptions from "./components/SortOptions";

function App() {
  const [products, setProducts] = useState(productsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("");

  useEffect(() => {
    let filtered = productsData;

    // Search
    if (searchQuery) {
      filtered = filtered.filter((p) => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category
    if (selectedCategory !== "All") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Sort
    if (sortOption === "lowToHigh") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortOption === "highToLow") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortOption === "rating") {
      filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    }

    setProducts(filtered);
  }, [searchQuery, selectedCategory, sortOption]);

  const categories = [...new Set(productsData.map((p) => p.category))];

  const handleAddToCart = (product) => {
    console.log("Added to Cart:", product.name);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <FilterBar 
        categories={categories} 
        selectedCategory={selectedCategory} 
        setSelectedCategory={setSelectedCategory} 
      />
      <SortOptions setSortOption={setSortOption} />
      <ProductList products={products} onAddToCart={handleAddToCart} />
    </div>
  );
}

export default App;
