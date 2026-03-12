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

  async function handleDelete(id) {
    try {
      await axios.delete(
        `https://api.p2.gc01aio.foxhub.space/apis/products/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.access_token}`,
          },
        }
      )

      fetchProducts()
    } catch (error) {
      console.log(error)
      alert(error.response.data.message)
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