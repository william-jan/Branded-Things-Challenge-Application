import { useState } from "react"
import Button from "./Button"

export default function AddStaffPage() {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [address, setAddress] = useState("")

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Add Staff</h2>

      <div className="max-w-xl p-5 bg-blue-200 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]">
        <div className="mb-4">
          <label className="block mb-2 font-medium">Username</label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Email</label>
          <input
            type="email"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Password</label>
          <input
            type="password"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Phone Number</label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={phoneNumber}
            onChange={(event) => setPhoneNumber(event.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Address</label>
          <textarea
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
          ></textarea>
        </div>

        <Button
          text="Add Staff"
          type="button"
          onClick={() =>
            console.log({
              username,
              email,
              password,
              phoneNumber,
              address,
            })
          }
        />
      </div>
    </div>
  )
}