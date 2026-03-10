import { useState } from "react"
import Button from "./Button"

export default function LoginPage({ setPage }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  function handleLogin(event) {
    event.preventDefault()
    setPage("products")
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

          <Button text="Login" type="submit" />
        </form>
      </div>
    </div>
  )
}