import { useEffect, useState } from "react"
import axios from "axios"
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
      alert(error.response.data.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  if (loading) {
    return <p>Loading...</p>
  }

  return <CategoryTable categories={categories} />
}