import { useEffect, useState } from "react"
import { useParams } from "react-router"
import axios from "axios"
import UploadImageForm from "../components/UploadImageForm"

export default function UploadImagePage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [imageFile, setImageFile] = useState(null)
  const [loading, setLoading] = useState(true)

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

      setProduct(data.data)
    } catch (error) {
      console.log(error)
      alert(error.response.data.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProductById()
  }, [id])

  if (loading) {
    return <p>Loading...</p>
  }

  return (
    <UploadImageForm
      product={product}
      imageFile={imageFile}
      setImageFile={setImageFile}
    />
  )
}