import axios from "axios"
import { useState } from "react"
import { Link, Navigate, useNavigate } from "react-router"
import Toastify from "toastify-js"
import Button from "../components/Button"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  async function handleLogin(event) {
    try {
      event.preventDefault()

      const { data } = await axios.post(
        "https://api.p2.gc01aio.foxhub.space/apis/auth/login",
        {
          email,
          password,
        }
      )

      localStorage.setItem("access_token", data.data.token)

      Toastify({
        text: "Login success",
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

      let message = "Login failed"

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

  if (localStorage.access_token) {
    return <Navigate to="/cms" />
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-6 bg-blue-400 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]">
        <h1 className="text-2xl font-bold text-center mb-5">Login CMS</h1>

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              className="w-full px-3 py-2 rounded-2xl border-2 border-black bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)]"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">Password</label>
            <input
              type="password"
              className="w-full px-3 py-2 rounded-2xl border-2 border-black bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)]"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <Button text="Login" type="submit" />
            <Link
              to="/"
              className="inline-block px-4 py-2 bg-yellow-300 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
            >
              Back to Public
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}