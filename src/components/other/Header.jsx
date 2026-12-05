const Header = ({ name, onLogout }) => {
  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl font-medium text-white">
        Hello <br />
        <span className="text-3xl font-semibold">{name} 👋</span>
      </h1>
      <button
        onClick={onLogout}
        className="rounded-md bg-red-600 px-5 py-2 text-lg font-medium text-white hover:bg-red-700"
      >
        Log out
      </button>
    </div>
  )
}

export default Header