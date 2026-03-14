import axios from "axios"
import { Link, useNavigate } from "react-router"
import Toastify from "toastify-js"
import Button from "./Button"

export default function ProductForm({
  title,
  categories,
  form,
  setForm,
  productId,
}) {
  const navigate = useNavigate()

  function handleChange(event) {
    const { name, value } = event.target

    let finalValue = value

    if (name === "price" || name === "stock" || name === "categoryId") {
      finalValue = +value
    }

    setForm({
      ...form,
      [name]: finalValue,
    })
  }

  async function handleSubmit(event) {
    try {
      event.preventDefault()

      if (productId) {
        await axios.put(
          `https://api.p2.gc01aio.foxhub.space/apis/products/products/${productId}`,
          form,
          {
            headers: {
              Authorization: `Bearer ${localStorage.access_token}`,
            },
          }
        )

        Toastify({
          text: "Product updated successfully",
          duration: 3000,
          close: true,
          gravity: "bottom",
          position: "right",
          style: {
            background: "#86EFAC",
            color: "black",
          },
        }).showToast()
      } else {
        await axios.post(
          "https://api.p2.gc01aio.foxhub.space/apis/products/products",
          form,
          {
            headers: {
              Authorization: `Bearer ${localStorage.access_token}`,
            },
          }
        )

        Toastify({
          text: "Product added successfully",
          duration: 3000,
          close: true,
          gravity: "bottom",
          position: "right",
          style: {
            background: "#86EFAC",
            color: "black",
          },
        }).showToast()
      }

      navigate("/cms")
    } catch (error) {
      console.log(error)

      let message = "Failed to save product"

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
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-2xl font-bold mt-10 mb-10 text-center">{title}</h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto p-8 bg-blue-200 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
      >
        <div className="mb-5">
          <label className="block mb-2 font-semibold">Name</label>
          <input
            type="text"
            name="name"
            className="w-full px-4 py-3 bg-white border-2 border-black rounded-xl outline-none"
            value={form.name}
            onChange={handleChange}
            placeholder="Input product name"
          />
        </div>

        <div className="mb-5">
          <label className="block mb-2 font-semibold">Description</label>
          <textarea
            name="description"
            className="w-full px-4 py-3 bg-white border-2 border-black rounded-xl outline-none min-h-28"
            value={form.description}
            onChange={handleChange}
            placeholder="Input description"
          ></textarea>
        </div>

        <div className="mb-5">
          <label className="block mb-2 font-semibold">Price</label>
          <input
            type="number"
            name="price"
            className="w-full px-4 py-3 bg-white border-2 border-black rounded-xl outline-none"
            value={form.price}
            onChange={handleChange}
            placeholder="Input price"
          />
        </div>

        <div className="mb-5">
          <label className="block mb-2 font-semibold">Stock</label>
          <input
            type="number"
            name="stock"
            className="w-full px-4 py-3 bg-white border-2 border-black rounded-xl outline-none"
            value={form.stock}
            onChange={handleChange}
            placeholder="Input stock"
          />
        </div>

        <div className="mb-5">
          <label className="block mb-2 font-semibold">Image Url</label>
          <input
            type="text"
            name="imgUrl"
            className="w-full px-4 py-3 bg-white border-2 border-black rounded-xl outline-none"
            value={form.imgUrl}
            onChange={handleChange}
            placeholder="Input image url"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-semibold">Category</label>
          <select
            name="categoryId"
            className="w-full px-4 py-3 bg-white border-2 border-black rounded-xl outline-none"
            value={form.categoryId}
            onChange={handleChange}
          >
            <option value={0}>-- Select Category --</option>
            {categories.map((category) => {
              return (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              )
            })}
          </select>
        </div>

        <div className="flex justify-center gap-3">
          <Button text={title} type="submit" />

          <Link
            to="/cms"
            className="inline-block px-4 py-2 bg-yellow-300 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
          >
            Back
          </Link>
        </div>
      </form>
    </div>
  )
}