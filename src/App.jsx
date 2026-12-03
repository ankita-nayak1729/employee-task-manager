import { useContext } from 'react'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [userData] = useContext(AuthContext)
  console.log(userData)

  return <AdminDashboard />
}

export default App