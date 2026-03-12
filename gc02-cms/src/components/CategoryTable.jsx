export default function CategoryTable({ categories }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Category List</h2>

      <div className="overflow-x-auto">
        <table className="w-full border-2 border-black bg-white rounded-2xl overflow-hidden">
          <thead className="bg-blue-300">
            <tr>
              <th className="border-2 border-black px-4 py-2">Id</th>
              <th className="border-2 border-black px-4 py-2">Name</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => {
              return (
                <tr key={category.id}>
                  <td className="border-2 border-black px-4 py-2">{category.id}</td>
                  <td className="border-2 border-black px-4 py-2">{category.name}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}