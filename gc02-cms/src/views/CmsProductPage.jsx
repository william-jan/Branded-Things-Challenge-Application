import { useEffect, useState } from "react"
import axios from "axios"
import ProductTable from "../components/ProductTable"

export default function CmsProductPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  async function fetchProducts() {
    try {
      setLoading(true)

      const { data } = await axios.get(
        "https://api.p2.gc01aio.foxhub.space/apis/products/products",
        {
          headers: {
            Authorization: `Bearer ${localStorage.access_token}`,
          },
        }
      )

      setProducts(data.data)
    } catch (error) {
      console.log(error)
      alert(error.response.data.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id, name) {
    try {
      await axios.delete(
        `https://api.p2.gc01aio.foxhub.space/apis/products/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.access_token}`,
          },
        }
      )

      Toastify({
        text: `${name} successfully deleted`,
        duration: 3000,
        close: true,
        gravity: "bottom",
        position: "right",
        style: {
          background: "#86EFAC",
          color: "black",
        },
      }).showToast()

      fetchProducts()
    } catch (error) {
      console.log(error)

      let message = "Failed to delete product"

      if (error.response) {
        message = error.response.data.message
      } else {
        message = error.message
      }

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
    }
  }
  useEffect(() => {
    fetchProducts()
  }, [])

  if (loading) {
    return <p>Loading...</p>
  }

  return <ProductTable products={products} handleDelete={handleDelete} />
}