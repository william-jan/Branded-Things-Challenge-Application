import axios from "axios"
import { useNavigate } from "react-router"
import Button from "./Button"

export default function ProductForm({ title, categories, form, setForm }) {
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

      await axios.post(
        "https://api.p2.gc01aio.foxhub.space/apis/products/products",
        form,
        {
          headers: {
            Authorization: `Bearer ${localStorage.access_token}`,
          },
        }
      )

      navigate("/cms")
    } catch (error) {
      console.log(error)
      alert(error.response.data.message)
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl p-5 bg-blue-200 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
      >
        <div className="mb-4">
          <label className="block mb-2 font-medium">Name</label>
          <input
            type="text"
            name="name"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Description</label>
          <textarea
            name="description"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={form.description}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Price</label>
          <input
            type="number"
            name="price"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={form.price}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Stock</label>
          <input
            type="number"
            name="stock"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={form.stock}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Image Url</label>
          <input
            type="text"
            name="imgUrl"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={form.imgUrl}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Category</label>
          <select
            name="categoryId"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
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

        <Button text={title} type="submit" />
      </form>
    </div>
  )
}