import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Home() {
  const { user, loading } = useAuth()

  if (loading) {
    return <p>Loading...</p>
  }

  return (
    <div className="flex flex-col items-center gap-4 mt-10">
      {user ? (
        <h1 className="text-2xl font-bold">Welcome, {user.fullName}</h1>
      ) : (
        <>
          <h1 className="text-2xl font-bold">You are not logged in</h1>
          <Link to="/login" className="text-red-400 hover:underline">
            Go to login
          </Link>
        </>
      )}
    </div>
  )
}

export default Home