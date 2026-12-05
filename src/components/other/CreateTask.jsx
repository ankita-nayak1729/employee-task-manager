import { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext)

  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')

  const employees = userData?.employees ?? []

  const submitHandler = (e) => {
    e.preventDefault()

    const newTask = {
      title,
      description,
      date,
      category,
      newTask: true,
      active: false,
      completed: false,
      failed: false,
    }

    const updatedEmployees = employees.map((emp) =>
      String(emp.id) === assignTo
        ? { ...emp, tasks: [...emp.tasks, newTask] }
        : emp
    )

    setUserData({ ...userData, employees: updatedEmployees })
    localStorage.setItem('employees', JSON.stringify(updatedEmployees))

    setTitle('')
    setDate('')
    setAssignTo('')
    setCategory('')
    setDescription('')
  }

  return (
    <div className="mt-7 rounded bg-[#1c1c1c] p-5">
      <form
        onSubmit={submitHandler}
        className="flex w-full flex-wrap items-start justify-between"
      >
        <div className="w-1/2">
          <div>
            <h3 className="mb-0.5 text-sm text-gray-300">Task Title</h3>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              type="text"
              placeholder="Make a UI design"
              className="mb-4 w-4/5 rounded border border-gray-400 bg-transparent px-2 py-1 text-sm text-white outline-none"
            />
          </div>
          <div>
            <h3 className="mb-0.5 text-sm text-gray-300">Date</h3>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              type="date"
              className="mb-4 w-4/5 rounded border border-gray-400 bg-transparent px-2 py-1 text-sm text-white outline-none"
            />
          </div>
          <div>
            <h3 className="mb-0.5 text-sm text-gray-300">Assign to</h3>
            <select
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
              required
              className="mb-4 w-4/5 rounded border border-gray-400 bg-[#1c1c1c] px-2 py-1 text-sm text-white outline-none"
            >
              <option value="">Select employee</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.firstName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <h3 className="mb-0.5 text-sm text-gray-300">Category</h3>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              type="text"
              placeholder="Design, Development, etc"
              className="mb-4 w-4/5 rounded border border-gray-400 bg-transparent px-2 py-1 text-sm text-white outline-none"
            />
          </div>
        </div>

        <div className="flex w-2/5 flex-col items-start">
          <h3 className="mb-0.5 text-sm text-gray-300">Description</h3>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="h-44 w-full rounded border border-gray-400 bg-transparent px-4 py-2 text-sm text-white outline-none"
          ></textarea>
          <button className="mt-4 w-full rounded bg-emerald-500 px-5 py-3 text-sm hover:bg-emerald-600">
            Create Task
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateTask