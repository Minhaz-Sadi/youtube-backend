import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

const handleLogout = async () => {
  try {
    await logout()
  } catch (err) {
    console.log('Logout error:', err)
  }
  navigate('/login')
}

  return (
    <nav className="sticky top-0 z-10 bg-gray-800 border-b border-gray-700 px-4 py-3 flex items-center justify-between">
      <Link to="/" className="text-xl font-bold text-red-500">
        Sadi Explains Tube
      </Link>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            <img
              src={user.avatar}
              alt="avatar"
              className="w-9 h-9 rounded-full object-cover"
            />
            <span className="text-white hidden sm:block">{user.username}</span>
            <button
              onClick={handleLogout}
              className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-white hover:underline">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar