import { useState } from "react"
import LoginPage from "./components/LoginPage"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"
import ProductTable from "./components/ProductTable"
import ProductForm from "./components/ProductForm"
import CategoryTable from "./components/CategoryTable"
import AddStaffPage from "./components/AddStaffPage"
import UploadImagePage from "./components/UploadImagePage"
import HomePage from "./components/HomePage"
import DetailPage from "./components/DetailPage"

function App() {
  const [page, setPage] = useState("home")

  return (
    <>
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "detail" && <DetailPage setPage={setPage} />}
      {page === "login" && <LoginPage setPage={setPage} />}

      {page !== "home" && page !== "detail" && page !== "login" && (
        <div className="p-5">
          <Navbar />

          <div className="mt-5 flex gap-5">
            <Sidebar setPage={setPage} />

            <main className="flex-1 p-5 bg-white border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              {page === "products" && <ProductTable setPage={setPage} />}
              {page === "addProduct" && <ProductForm title="Add Product" />}
              {page === "editProduct" && <ProductForm title="Edit Product" />}
              {page === "uploadImage" && <UploadImagePage />}
              {page === "categories" && <CategoryTable />}
              {page === "addStaff" && <AddStaffPage />}
            </main>
          </div>
        </div>
      )}
    </>
  )
}

export default App