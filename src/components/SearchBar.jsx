export default function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="flex justify-center my-4">
      <input 
        type="text" 
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search products..."
        className="w-1/2 p-2 border rounded"
      />
    </div>
  );
}
