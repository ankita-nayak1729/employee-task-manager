import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
  const [userData] = useContext(AuthContext)
  const employees = userData?.employees ?? []

  return (
    <div className="mt-5 rounded bg-[#1c1c1c] p-5">
      <div className="mb-2 flex justify-between rounded bg-emerald-600 px-4 py-2 text-white">
        <h2 className="w-1/5 text-lg font-medium">Employee</h2>
        <h3 className="w-1/5 text-lg font-medium">New Task</h3>
        <h5 className="w-1/5 text-lg font-medium">Active</h5>
        <h5 className="w-1/5 text-lg font-medium">Completed</h5>
        <h5 className="w-1/5 text-lg font-medium">Failed</h5>
      </div>
      <div>
        {employees.map((emp) => (
          <div
            key={emp.id}
            className="mb-2 flex justify-between rounded border border-emerald-500 px-4 py-2"
          >
            <h2 className="w-1/5 text-lg font-medium text-white">
              {emp.firstName}
            </h2>
            <h3 className="w-1/5 text-lg font-medium text-blue-400">
              {emp.tasks.filter((t) => t.newTask).length}
            </h3>
            <h5 className="w-1/5 text-lg font-medium text-yellow-400">
              {emp.tasks.filter((t) => t.active).length}
            </h5>
            <h5 className="w-1/5 text-lg font-medium text-green-400">
              {emp.tasks.filter((t) => t.completed).length}
            </h5>
            <h5 className="w-1/5 text-lg font-medium text-red-400">
              {emp.tasks.filter((t) => t.failed).length}
            </h5>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllTask