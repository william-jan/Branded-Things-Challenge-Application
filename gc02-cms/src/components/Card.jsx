export default function Card({ product, setPage }) {
  return (
    <div className="bg-yellow-300 p-4 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]">
      <div className="w-full h-40 flex items-center justify-center bg-white border-2 border-black rounded-2xl mb-4">
        <span>No Image</span>
      </div>

      <h3 className="text-lg font-bold mb-2">{product.name}</h3>
      <p className="mb-2">{product.category}</p>
      <p className="mb-4">Rp {product.price}</p>

      <button
        className="px-3 py-2 bg-blue-300 border-2 border-black rounded-2xl"
        onClick={() => setPage("detail")}
      >
        See Detail
      </button>
    </div>
  )
}