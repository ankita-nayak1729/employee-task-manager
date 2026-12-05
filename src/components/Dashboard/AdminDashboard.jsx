import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'

const AdminDashboard = ({ onLogout }) => {
  return (
    <div className="min-h-screen w-full bg-gray-900 p-10">
      <Header onLogout={onLogout} />
      <CreateTask />
      <AllTask />
    </div>
  )
}

export default AdminDashboard