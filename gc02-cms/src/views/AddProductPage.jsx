import { useEffect, useState } from "react"
import axios from "axios"
import ProductForm from "../components/ProductForm"

export default function AddProductPage() {
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    imgUrl: "",
    categoryId: 0,
  })

  async function fetchCategories() {
    try {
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
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  return (
    <ProductForm
      title="Add Product"
      categories={categories}
      form={form}
      setForm={setForm}
    />
  )
}