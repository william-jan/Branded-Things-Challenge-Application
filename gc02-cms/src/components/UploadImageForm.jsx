import axios from "axios"
import { Link, useNavigate } from "react-router"
import Toastify from "toastify-js"
import Button from "./Button"

export default function UploadImageForm({ product, imageFile, setImageFile }) {
  const navigate = useNavigate()

  function handleFileChange(event) {
    setImageFile(event.target.files[0])
  }

  async function handleSubmit(event) {
    try {
      event.preventDefault()

      const formData = new FormData()
      formData.append("file", imageFile)

      await axios.patch(
        `https://api.p2.gc01aio.foxhub.space/apis/products/products/${product.id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.access_token}`,
          },
        }
      )

      Toastify({
        text: "Image uploaded successfully",
        duration: 3000,
        close: true,
        gravity: "bottom",
        position: "right",
        style: {
          background: "#86EFAC",
          color: "black",
        },
      }).showToast()

      navigate("/cms")
    } catch (error) {
      console.log(error)

      let message = "Failed to upload image"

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

  return (
    <div className="min-h-screen flex items-center justify-center p-5">
      <div className="w-full max-w-xl">
        <h2 className="text-2xl font-bold mb-4 text-center">Upload Image</h2>

        <form
          onSubmit={handleSubmit}
          className="p-5 bg-blue-200 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
        >
          <div className="mb-4">
            <label className="block mb-2 font-medium">Product Name</label>
            <input
              type="text"
              value={product.name}
              readOnly
              className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">Current Image</label>
            <div className="w-48 h-48 mx-auto bg-white border-2 border-black rounded-2xl overflow-hidden">
              <img
                src={product.imgUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">Choose Image</label>
            <input
              type="file"
              className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
              onChange={handleFileChange}
            />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <Button text="Upload Image" type="submit" />

            <Link
              to="/cms"
              className="inline-block px-4 py-2 bg-yellow-300 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
            >
              Back
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}