import { useState } from "react"
import Button from "./Button"

export default function ProductForm({ title }) {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState("")
  const [stock, setStock] = useState("")
  const [imgUrl, setImgUrl] = useState("")
  const [category, setCategory] = useState("")

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      <div className="max-w-xl p-5 bg-blue-200 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]">
        <div className="mb-4">
          <label className="block mb-2 font-medium">Name</label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Description</label>
          <textarea
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          ></textarea>
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Price</label>
          <input
            type="number"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Stock</label>
          <input
            type="number"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={stock}
            onChange={(event) => setStock(event.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Image Url</label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={imgUrl}
            onChange={(event) => setImgUrl(event.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Category</label>
          <select
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">-- Select Category --</option>
            <option value="Tops">Tops</option>
            <option value="Bottoms">Bottoms</option>
            <option value="Furniture">Furniture</option>
            <option value="Lighting">Lighting</option>
          </select>
        </div>

        <Button
          text={title}
          type="button"
          onClick={() =>
            console.log({
              name,
              description,
              price,
              stock,
              imgUrl,
              category,
            })
          }
        />
      </div>
    </div>
  )
}