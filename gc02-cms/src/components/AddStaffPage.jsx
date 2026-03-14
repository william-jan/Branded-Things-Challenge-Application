import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router"
import Toastify from "toastify-js"
import Button from "./Button"

export default function AddStaffPage() {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [address, setAddress] = useState("")
  const navigate = useNavigate()

  async function handleSubmit(event) {
    try {
      event.preventDefault()

      await axios.post(
        "https://api.p2.gc01aio.foxhub.space/apis/auth/add-user",
        {
          username,
          email,
          password,
          phoneNumber,
          address,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.access_token}`,
          },
        }
      )

      Toastify({
        text: "Staff added successfully",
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

      let message = "Failed to add staff"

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
      <h2 className="text-2xl font-bold mt-10 mb-10 text-center">Add Staff</h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto p-8 bg-blue-200 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
      >
        <div className="mb-5">
          <label className="block mb-2 font-semibold">Username</label>
          <input
            type="text"
            className="w-full px-4 py-3 bg-white border-2 border-black rounded-xl outline-none"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Input username"
          />
        </div>

        <div className="mb-5">
          <label className="block mb-2 font-semibold">Email</label>
          <input
            type="email"
            className="w-full px-4 py-3 bg-white border-2 border-black rounded-xl outline-none"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Input email"
          />
        </div>

        <div className="mb-5">
          <label className="block mb-2 font-semibold">Password</label>
          <input
            type="password"
            className="w-full px-4 py-3 bg-white border-2 border-black rounded-xl outline-none"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Input password"
          />
        </div>

        <div className="mb-5">
          <label className="block mb-2 font-semibold">Phone Number</label>
          <input
            type="text"
            className="w-full px-4 py-3 bg-white border-2 border-black rounded-xl outline-none"
            value={phoneNumber}
            onChange={(event) => setPhoneNumber(event.target.value)}
            placeholder="Input phone number"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-semibold">Address</label>
          <textarea
            className="w-full px-4 py-3 bg-white border-2 border-black rounded-xl outline-none min-h-28"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Input address"
          ></textarea>
        </div>

        <div className="flex justify-center">
          <Button text="Add Staff" type="submit" />
        </div>
      </form>
    </div>
  )
}