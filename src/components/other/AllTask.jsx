const employees = [
  { name: 'Aarav', newTask: 2, active: 1, completed: 3, failed: 0 },
  { name: 'Diya', newTask: 1, active: 2, completed: 4, failed: 1 },
  { name: 'Kabir', newTask: 0, active: 3, completed: 2, failed: 1 },
  { name: 'Meera', newTask: 3, active: 1, completed: 5, failed: 0 },
]

const AllTask = () => {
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
            key={emp.name}
            className="mb-2 flex justify-between rounded border border-emerald-500 px-4 py-2"
          >
            <h2 className="w-1/5 text-lg font-medium text-white">{emp.name}</h2>
            <h3 className="w-1/5 text-lg font-medium text-blue-400">{emp.newTask}</h3>
            <h5 className="w-1/5 text-lg font-medium text-yellow-400">{emp.active}</h5>
            <h5 className="w-1/5 text-lg font-medium text-green-400">{emp.completed}</h5>
            <h5 className="w-1/5 text-lg font-medium text-red-400">{emp.failed}</h5>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllTask