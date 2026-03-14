import { useEffect, useState } from "react"
import { Link } from "react-router"
import axios from "axios"
import Card from "../components/Card"

export default function HomePage() {
  const [allProducts, setAllProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  const [inputSearch, setInputSearch] = useState("")
  const [search, setSearch] = useState("")
  const [sort, setSort] = useState("AZ")
  const [filter, setFilter] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPage, setTotalPage] = useState(0)

  const limit = 12
  const pages = generatePages()

  async function fetchProducts() {
    try {
      setLoading(true)

      let url = `https://api.p2.gc01aio.foxhub.space/apis/pub/products/products?limit=${limit}&page=${currentPage}`

      if (search) {
        url += `&q=${search}`
      }

      if (filter) {
        url += `&i=${filter}`
      }

      const { data } = await axios.get(url)

      let result = data.data

      if (sort === "AZ") {
        result.sort((a, b) => a.name.localeCompare(b.name))
      }

      if (sort === "ZA") {
        result.sort((a, b) => b.name.localeCompare(a.name))
      }

      setAllProducts(result)
      setProducts(result)
      setCurrentPage(data.meta.page)
      setTotalPage(data.meta.totalPages)
    } catch (error) {
      console.log(error)
      setProducts([])
      setTotalPage(0)
    } finally {
      setLoading(false)
    }
  }

  async function fetchCategories() {
    try {
      const { data } = await axios.get(
        "https://api.p2.gc01aio.foxhub.space/apis/pub/products/categories"
      )

      setCategories(data.data)
    } catch (error) {
      console.log(error)
    }
  }

  function generatePages() {
    const array = []

    for (let i = 1; i <= totalPage; i++) {
      array.push(i)
    }

    return array
  }

  function handleSearch(event) {
    event.preventDefault()
    setSearch(inputSearch)
    setCurrentPage(1)
  }

  function handleSort(event) {
    setSort(event.target.value)
    setCurrentPage(1)
  }

  function handleFilter(event) {
    setFilter(event.target.value)
    setCurrentPage(1)
  }

  function handlePages(page) {
    setCurrentPage(page)
  }

  function handlePrevious() {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  function handleNext() {
    if (currentPage < totalPage) {
      setCurrentPage(currentPage + 1)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [search, sort, filter, currentPage])

  return (
    <>
      <div className="p-5">
        <div className="flex flex-col items-center gap-3 mb-8">
          <h1 className="text-4xl font-bold">Branded Things</h1>

          <Link
            to="/login"
            className="inline-block px-4 py-2 bg-blue-300 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
          >
            Go to Login
          </Link>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <form
            className="border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)] bg-white"
            onSubmit={handleSearch}
          >
            <div className="relative flex items-center w-full h-12 rounded-2xl overflow-hidden">
              <input
                className="h-full w-full outline-none text-sm text-gray-800 pr-3"
                type="text"
                placeholder="   🔎  Search something.."
                value={inputSearch}
                onChange={(event) => setInputSearch(event.target.value)}
              />
            </div>
          </form>

          <select
            className="h-12 px-3 border-2 border-black rounded-2xl bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)]"
            value={sort}
            onChange={handleSort}
          >
            <option value="AZ">Name A-Z</option>
            <option value="ZA">Name Z-A</option>
          </select>

          <select
            className="h-12 px-3 border-2 border-black rounded-2xl bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)]"
            value={filter}
            onChange={handleFilter}
          >
            <option value="">-- Filter Category --</option>
            {categories.map((category) => {
              return (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              )
            })}
          </select>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : products.length === 0 ? (
          <p className="text-center font-bold">No products found</p>
        ) : (
          <div id="PAGE-HOME" className="flex justify-center">
            <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {products.map((product) => {
                return <Card key={product.id} product={product} />
              })}
            </main>
          </div>
        )}
      </div>

      {totalPage > 0 && (
        <nav className="flex items-center justify-center gap-x-1 mb-10">
          <button
            type="button"
            className="min-h-[38px] min-w-[38px] flex justify-center items-center rounded-lg border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] py-2 px-3 text-sm disabled:bg-purple-400"
            onClick={handlePrevious}
            disabled={currentPage <= 1}
          >
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-x-1">
            {pages.map((page) => {
              return (
                <div key={page}>
                  <button
                    type="button"
                    className={
                      page === currentPage
                        ? "min-h-[38px] min-w-[38px] flex justify-center items-center bg-purple-400 py-2 px-3 text-sm border-2 border-black rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,1)]"
                        : "min-h-[38px] min-w-[38px] flex justify-center items-center rounded-lg border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] py-2 px-3 text-sm"
                    }
                    onClick={() => handlePages(page)}
                  >
                    {page}
                  </button>
                </div>
              )
            })}
          </div>

          <button
            type="button"
            className="min-h-[38px] min-w-[38px] flex justify-center items-center rounded-lg border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] py-2 px-3 text-sm disabled:bg-purple-400"
            onClick={handleNext}
            disabled={currentPage >= totalPage}
          >
            <span>Next</span>
          </button>
        </nav>
      )}
    </>
  )
}