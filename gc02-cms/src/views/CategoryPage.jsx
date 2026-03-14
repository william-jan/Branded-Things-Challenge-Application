import { useEffect, useState } from "react"
import axios from "axios"
import Toastify from "toastify-js"
import CategoryTable from "../components/CategoryTable"

export default function CategoryPage() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  async function fetchCategories() {
    try {
      setLoading(true)

      const { data } = await axios.get(
        "https://api.p2.gc01aio.foxhub.space/apis/products/categories",
        {
          headers: {
            Authorization: `Bearer ${localStorage.access_token}`,
          },
        }
      )

      setCategories(data.data)
    } catch (error) {
      console.log(error)

      let message = "Failed to fetch categories"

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
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  if (loading) {
    return <p className="text-center text-xl font-bold mt-10">Loading...</p>
  }

  return <CategoryTable categories={categories} />
}