export default function Button({ text, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="px-4 py-2 border-2 border-black rounded-2xl bg-gray-700 text-white shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-black"
    >
      {text}
    </button>
  )
}