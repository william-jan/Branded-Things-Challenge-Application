import { Link } from "react-router"

export default function Card({ product }) {
  return (
    <div className="bg-yellow-300 p-4 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]">
      <div className="w-full h-40 flex items-center justify-center bg-white border-2 border-black rounded-2xl mb-4 overflow-hidden">
        <img
          src={product.imgUrl}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <h3 className="text-lg font-bold mb-2">{product.name}</h3>
      <p className="mb-2">{product?.Category?.name}</p>
      <p className="mb-4">Rp {product.price}</p>

      <Link
        to={`/detail/${product.id}`}
        className="inline-block px-3 py-2 bg-blue-300 border-2 border-black rounded-2xl"
      >
        See Detail
      </Link>
    </div>
  )
}