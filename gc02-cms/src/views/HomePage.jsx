import { useEffect, useState } from "react"
import axios from "axios"
import Card from "../components/Card"

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false)

  async function fetchProducts() {
    try {
      setLoading(true)

      const { data } = await axios.get(
        `https://api.p2.gc01aio.foxhub.space/apis/pub/products/products?limit=12&q=${search}`
      )
      console.log(data.data)
      setProducts(data.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [search])

  return (
    <div className="p-5">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-3xl font-bold">Branded Things</h1>
      </div>

      <div className="max-w-md mx-auto border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)] mb-5">
        <div className="relative flex items-center w-full h-12 rounded-2xl bg-white overflow-hidden">
          <div className="grid place-items-center h-full w-12 text-gray-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <input
            className="peer h-full w-full outline-none text-sm text-gray-800 pr-2"
            type="text"
            placeholder="Search something.."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-4 gap-5">
          {products.map((product) => {
            return <Card key={product.id} product={product} />
          })}
        </div>
      )}
    </div>
  )
}