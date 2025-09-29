export default function ProductCard({ product, onAddToCart }) {
  console.log(product.image)
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col">
      <img src={product.image} alt={product.name} className="rounded-md h-40 w-full object-cover mb-3" />
      <h2 className="font-semibold text-lg">{product.name}</h2>
      <p className="text-gray-500">{product.category}</p>
      <p className="text-blue-600 font-bold">₹{product.price}</p>
      <p className="text-yellow-500">⭐ {product.rating}</p>
      <button 
        onClick={() => onAddToCart(product)}
        className="mt-3 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}
