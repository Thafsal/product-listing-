export default function SortOptions({ setSortOption }) {
  return (
    <div className="flex justify-center gap-4 my-4">
      <select 
        className="p-2 border rounded"
        onChange={(e) => setSortOption(e.target.value)}
      >
        <option value="">Sort By</option>
        <option value="lowToHigh">Price: Low to High</option>
        <option value="highToLow">Price: High to Low</option>
        <option value="rating">Rating</option>
      </select>
    </div>
  );
}
