import { useNavigate } from "react-router"

export default function ProductTable({ products, handleDelete }) {
  const navigate = useNavigate()

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Product List</h2>

      <div className="overflow-x-auto">
        <table className="w-full border-2 border-black bg-white rounded-2xl overflow-hidden">
          <thead className="bg-blue-300">
            <tr>
              <th className="border-2 border-black px-4 py-2">Id</th>
              <th className="border-2 border-black px-4 py-2">Name</th>
              <th className="border-2 border-black px-4 py-2">Price</th>
              <th className="border-2 border-black px-4 py-2">Stock</th>
              <th className="border-2 border-black px-4 py-2">Image</th>
              <th className="border-2 border-black px-4 py-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => {
              return (
                <tr key={product.id}>
                  <td className="border-2 border-black px-4 py-2">{product.id}</td>
                  <td className="border-2 border-black px-4 py-2">{product.name}</td>
                  <td className="border-2 border-black px-4 py-2">{product.price}</td>
                  <td className="border-2 border-black px-4 py-2">{product.stock}</td>
                  <td className="border-2 border-black px-4 py-2">
                    <img
                      src={product.imgUrl}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg border"
                    />
                  </td>
                  <td className="border-2 border-black px-4 py-2">
                    <div className="flex gap-2">
                      <button
                        className="px-3 py-1 bg-yellow-300 border-2 border-black rounded-xl"
                        onClick={() => navigate(`/cms/edit/${product.id}`)}
                      >
                        Edit
                      </button>

                      <button
                        className="px-3 py-1 bg-red-400 border-2 border-black rounded-xl text-white"
                        onClick={() => handleDelete(product.id)}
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