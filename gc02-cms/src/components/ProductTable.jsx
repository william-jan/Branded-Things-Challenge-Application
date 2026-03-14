import { useNavigate } from "react-router"

export default function ProductTable({ products, handleDelete }) {
  const navigate = useNavigate()

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-12 mt-10 text-center">Product List</h2>

      <div className="overflow-x-auto border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)] bg-white">
        <table className="w-full border-collapse">
          <thead className="bg-blue-300">
            <tr>
              <th className="border-b-2 border-r border-black px-4 py-3 text-center">Name</th>
              <th className="border-b-2 border-r border-black px-4 py-3 text-center">Price</th>
              <th className="border-b-2 border-r border-black px-4 py-3 text-center">Stock</th>
              <th className="border-b-2 border-r border-black px-4 py-3 text-center">Image</th>
              <th className="border-b-2 border-black px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => {
              return (
                <tr key={product.id} className="border-b border-black">
                  <td className="border-r border-black px-4 py-3">{product.name}</td>
                  <td className="border-r border-black px-4 py-3 text-center">Rp {product.price}</td>
                  <td className="border-r border-black px-4 py-3 text-center">{product.stock}</td>
                  <td className="border-r border-black px-4 py-3">
                    <div className="flex justify-center">
                      <img
                        src={product.imgUrl}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg border-2 border-black"
                      />
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                      <button
                        className="px-3 py-1 bg-yellow-300 border-2 border-black rounded-xl"
                        onClick={() => navigate(`/cms/edit/${product.id}`)}
                      >
                        Edit
                      </button>

                      <button
                        className="px-3 py-1 bg-blue-300 border-2 border-black rounded-xl"
                        onClick={() => navigate(`/cms/upload/${product.id}`)}
                      >
                        Upload
                      </button>

                      <button
                        className="px-3 py-1 bg-red-400 border-2 border-black rounded-xl text-white"
                        onClick={() => handleDelete(product.id, product.name)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}