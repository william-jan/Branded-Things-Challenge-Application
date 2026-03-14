import { Link, useParams } from "react-router"
import axios from "axios"
import Toastify from "toastify-js"
import { useEffect, useState } from "react"

export default function DetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  async function fetchProduct() {
    try {
      setLoading(true)
      setError("")

      const { data } = await axios.get(
        `https://api.p2.gc01aio.foxhub.space/apis/pub/products/products/${id}`
      )

      setProduct(data.data)
    } catch (error) {
      console.log(error)

      let message = "Failed to fetch product detail"

      if (error.response) {
        message = error.response.data.message
      } else {
        message = error.message
      }

      setError(message)

      Toastify({
        text: message,
        duration: 3000,
        close: true,
        gravity: "bottom",
        position: "right",
        style: {
          background: "#FCA5A5",
          color: "black",
        },
      }).showToast()
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProduct()
  }, [id])

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-5">
        <div className="w-full max-w-4xl bg-yellow-300 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)] p-6">
          <p className="text-red-500 font-bold mb-4">{error}</p>
          <Link
            to="/"
            className="inline-block px-4 py-2 bg-blue-300 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
          >
            Back
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-5">
      <div className="w-full max-w-4xl bg-yellow-300 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)] p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="w-full h-[350px] bg-white border-2 border-black rounded-2xl overflow-hidden flex items-center justify-center">
            <img
              src={product.imgUrl}
              alt={product.name}
              className="max-w-full max-h-full object-contain"
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

            <div className="space-y-2 mb-5">
              <p>
                <span className="font-bold">Category:</span>{" "}
                {product?.category?.name}
              </p>
              <p>
                <span className="font-bold">Price:</span> Rp {product.price}
              </p>
              <p>
                <span className="font-bold">Stock:</span> {product.stock}
              </p>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-bold mb-2">Description</h2>
              <p className="leading-7">{product.description}</p>
            </div>

            <Link
              to="/"
              className="inline-block px-4 py-2 bg-blue-300 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
            >
              Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}