import Button from "./Button"

export default function UploadImagePage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Upload Image</h2>

      <div className="max-w-xl p-5 bg-blue-200 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]">
        <div className="mb-4">
          <label className="block mb-2 font-medium">Product Name</label>
          <input
            type="text"
            value="Oversized T-Shirt"
            readOnly
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Current Image</label>
          <div className="w-48 h-48 flex items-center justify-center bg-white border-2 border-black rounded-2xl">
            <span>No Image Preview</span>
          </div>
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Choose Image</label>
          <input
            type="file"
            className="w-full px-3 py-2 bg-white border-2 border-black rounded-2xl"
          />
        </div>

        <Button text="Upload Image" type="button" />
      </div>
    </div>
  )
}