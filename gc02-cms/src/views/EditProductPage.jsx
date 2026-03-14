import { useEffect, useState } from "react"
import { useParams } from "react-router"
import axios from "axios"
import ProductForm from "../components/ProductForm"

export default function EditProductPage() {
  const { id } = useParams()

  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    imgUrl: "",
    categoryId: 0,
  })
  const [loading, setLoading] = useState(true)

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

  async function fetchProductById() {
    try {
      setLoading(true)

      const { data } = await axios.get(
        `https://api.p2.gc01aio.foxhub.space/apis/products/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.access_token}`,
          },
        }
      )

      setForm({
        name: data.data.name,
        description: data.data.description,
        price: data.data.price,
        stock: data.data.stock,
        imgUrl: data.data.imgUrl,
        categoryId: data.data.categoryId,
      })
    } catch (error) {
      console.log(error)
      alert(error.response.data.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
    fetchProductById()
  }, [id])

  if (loading) {
    return <p>Loading...</p>
  }

  return (
    <ProductForm
      title="Edit Product"
      categories={categories}
      form={form}
      setForm={setForm}
      productId={id}
    />
  )
}