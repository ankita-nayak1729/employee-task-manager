import { useEffect } from 'react'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { setLocalStorage, getLocalStorage } from './utils/localStorage'

const App = () => {
  useEffect(() => {
    setLocalStorage()
    const data = getLocalStorage()
    console.log(data)
  }, [])

  return <AdminDashboard />
}

export default App