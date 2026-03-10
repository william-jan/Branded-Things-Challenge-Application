export default function ProductTable({ setPage }) {
  const products = [
    {
      id: 1,
      name: "Oversized T-Shirt",
      category: "Tops",
      price: 199000,
      stock: 15,
    },
    {
      id: 2,
      name: "Slim Fit Jeans",
      category: "Bottoms",
      price: 349000,
      stock: 10,
    },
    {
      id: 3,
      name: "Wooden Dining Chair",
      category: "Furniture",
      price: 899000,
      stock: 5,
    },
    {
      id: 4,
      name: "Modern Table Lamp",
      category: "Lighting",
      price: 459000,
      stock: 7,
    },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Product List</h2>

      <div className="overflow-x-auto">
        <table className="w-full border-2 border-black bg-white rounded-2xl overflow-hidden">
          <thead className="bg-blue-300">
            <tr>
              <th className="border-2 border-black px-4 py-2">Id</th>
              <th className="border-2 border-black px-4 py-2">Name</th>
              <th className="border-2 border-black px-4 py-2">Category</th>
              <th className="border-2 border-black px-4 py-2">Price</th>
              <th className="border-2 border-black px-4 py-2">Stock</th>
              <th className="border-2 border-black px-4 py-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => {
              return (
                <tr key={product.id}>
                  <td className="border-2 border-black px-4 py-2">{product.id}</td>
                  <td className="border-2 border-black px-4 py-2">{product.name}</td>
                  <td className="border-2 border-black px-4 py-2">{product.category}</td>
                  <td className="border-2 border-black px-4 py-2">{product.price}</td>
                  <td className="border-2 border-black px-4 py-2">{product.stock}</td>
                  <td className="border-2 border-black px-4 py-2">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-yellow-300 border-2 border-black rounded-xl" onClick={() => setPage("editProduct")}>
                        Edit
                      </button>
                      <button className="px-3 py-1 bg-red-400 border-2 border-black rounded-xl text-white">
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