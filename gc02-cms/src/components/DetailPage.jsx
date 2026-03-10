export default function DetailPage({ setPage }) {
  return (
    <div className="p-5">
      <button
        className="mb-5 px-3 py-2 bg-yellow-300 border-2 border-black rounded-2xl"
        onClick={() => setPage("home")}
      >
        Back
      </button>

      <div className="p-5 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)] bg-white">
        <div className="w-full h-64 flex items-center justify-center bg-gray-100 border-2 border-black rounded-2xl mb-5">
          <span>No Image</span>
        </div>

        <h1 className="text-3xl font-bold mb-3">Oversized T-Shirt</h1>
        <p className="mb-2">Category: Tops</p>
        <p className="mb-2">Price: Rp 199000</p>
        <p className="mb-2">Stock: 15</p>
        <p className="mt-4">
          Comfortable oversized t-shirt with simple and modern style.
        </p>
      </div>
    </div>
  )
}