import { Link, useParams } from "react-router"
import axios from "axios"
import { useEffect, useState } from "react"

export default function DetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  async function fetchProduct() {
    try {
      setLoading(true)

      const { data } = await axios.get(
        `https://api.p2.gc01aio.foxhub.space/apis/pub/products/products/${id}`
      )

      setProduct(data.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProduct()
  }, [id])

  if (loading) {
    return <p>Loading...</p>
  }

  return (
    <div className="p-5 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)] bg-white">
      <div className="w-full h-64 flex items-center justify-center bg-gray-100 border-2 border-black rounded-2xl mb-5 overflow-hidden">
        <img
          src={product.imgUrl}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <h1 className="text-3xl font-bold mb-3">{product.name}</h1>
      <p className="mb-2">Category: {product?.Category?.name}</p>
      <p className="mb-2">Price: Rp {product.price}</p>
      <p className="mb-2">Stock: {product.stock}</p>
      <p className="mt-4">{product.description}</p>

      <Link
        to="/"
        className="inline-block mt-5 px-3 py-2 bg-yellow-300 border-2 border-black rounded-2xl"
      >
        Back
      </Link>
    </div>
  )
}