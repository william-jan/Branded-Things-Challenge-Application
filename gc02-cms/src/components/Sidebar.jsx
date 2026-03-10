export default function Sidebar({ setPage }) {
  return (
    <aside className="w-64 min-h-screen p-4 bg-yellow-300 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]">
      <h2 className="text-xl font-bold mb-4">Menu</h2>

      <div className="flex flex-col gap-3">
        <a
          className="cursor-pointer font-medium"
          onClick={() => setPage("products")}
        >
          Products
        </a>

        <a
          className="cursor-pointer font-medium"
          onClick={() => setPage("addProduct")}
        >
          Add Product
        </a>

        <a
          className="cursor-pointer font-medium"
          onClick={() => setPage("editProduct")}
        >
          Edit Product
        </a>

        <a
          className="cursor-pointer font-medium"
          onClick={() => setPage("uploadImage")}
        >
          Upload Image
        </a>

        <a
          className="cursor-pointer font-medium"
          onClick={() => setPage("categories")}
        >
          Categories
        </a>

        <a
          className="cursor-pointer font-medium"
          onClick={() => setPage("addStaff")}
        >
          Add Staff
        </a>

        <a
          className="cursor-pointer font-medium"
          onClick={() => setPage("login")}
        >
          Logout
        </a>
      </div>
    </aside>
  )
}