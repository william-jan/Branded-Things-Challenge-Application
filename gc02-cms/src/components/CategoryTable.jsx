export default function CategoryTable({ categories }) {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-12 mt-10 text-center">Category List</h2>

      <div className="overflow-x-auto border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)] bg-white">
        <table className="w-full border-collapse">
          <thead className="bg-blue-300">
            <tr>
              <th className="border-b-2 border-r border-black px-4 py-3 text-center w-32">
                Id
              </th>
              <th className="border-b-2 border-black px-4 py-3 text-center">
                Name
              </th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => {
              return (
                <tr key={category.id} className="border-b border-black">
                  <td className="border-r border-black px-4 py-3 text-center">
                    {category.id}
                  </td>
                  <td className="px-4 py-3">
                    {category.name}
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