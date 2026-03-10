import Card from "./Card"

export default function HomePage({ setPage }) {
  const products = [
    {
      id: 1,
      name: "Oversized T-Shirt",
      category: "Tops",
      price: 199000,
    },
    {
      id: 2,
      name: "Slim Fit Jeans",
      category: "Bottoms",
      price: 349000,
    },
    {
      id: 3,
      name: "Wooden Dining Chair",
      category: "Furniture",
      price: 899000,
    },
    {
      id: 4,
      name: "Modern Table Lamp",
      category: "Lighting",
      price: 459000,
    },
  ]

  return (
    <div className="p-5">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-3xl font-bold">Branded Things</h1>

        <button
          className="px-4 py-2 bg-purple-300 border-2 border-black rounded-2xl"
          onClick={() => setPage("login")}
        >
          Go to CMS
        </button>
      </div>

      <div className="grid grid-cols-4 gap-5">
        {products.map((product) => {
          return <Card key={product.id} product={product} setPage={setPage} />
        })}
      </div>
    </div>
  )
}