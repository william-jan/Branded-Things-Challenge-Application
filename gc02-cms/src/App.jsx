import { BrowserRouter, Routes, Route } from "react-router"
import LoginPage from "./views/LoginPage"
import HomePage from "./views/HomePage"
import DetailPage from "./views/DetailPage"
import AddProductPage from "./views/AddProductPage"
import BaseLayout from "./views/BaseLayout"
import CmsProductPage from "./views/CmsProductPage"
import CategoryPage from "./views/CategoryPage"
import AddUserPage from "./views/AddUserPage"
import EditProductPage from "./views/EditProductPage"
import UploadImagePage from "./views/UploadImagePage"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/" element={<HomePage />} />
        <Route path="/detail/:id" element={<DetailPage />} />

        <Route element={<BaseLayout />}>
          <Route path="/cms" element={<CmsProductPage />} />
          <Route path="/cms/add" element={<AddProductPage />} />
          <Route path="/cms/edit/:id" element={<EditProductPage />} />
          <Route path="/cms/upload/:id" element={<UploadImagePage />} />
          <Route path="/cms/categories" element={<CategoryPage />} />
          <Route path="/cms/add-user" element={<AddUserPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App