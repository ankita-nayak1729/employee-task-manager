const CreateTask = () => {
  return (
    <div className="mt-7 rounded bg-[#1c1c1c] p-5">
      <form className="flex w-full flex-wrap items-start justify-between">
        <div className="w-1/2">
          <div>
            <h3 className="mb-0.5 text-sm text-gray-300">Task Title</h3>
            <input
              type="text"
              placeholder="Make a UI design"
              className="mb-4 w-4/5 rounded border border-gray-400 bg-transparent px-2 py-1 text-sm text-white outline-none"
            />
          </div>
          <div>
            <h3 className="mb-0.5 text-sm text-gray-300">Date</h3>
            <input
              type="date"
              className="mb-4 w-4/5 rounded border border-gray-400 bg-transparent px-2 py-1 text-sm text-white outline-none"
            />
          </div>
          <div>
            <h3 className="mb-0.5 text-sm text-gray-300">Assign to</h3>
            <input
              type="text"
              placeholder="Employee name"
              className="mb-4 w-4/5 rounded border border-gray-400 bg-transparent px-2 py-1 text-sm text-white outline-none"
            />
          </div>
          <div>
            <h3 className="mb-0.5 text-sm text-gray-300">Category</h3>
            <input
              type="text"
              placeholder="Design, Development, etc"
              className="mb-4 w-4/5 rounded border border-gray-400 bg-transparent px-2 py-1 text-sm text-white outline-none"
            />
          </div>
        </div>

        <div className="flex w-2/5 flex-col items-start">
          <h3 className="mb-0.5 text-sm text-gray-300">Description</h3>
          <textarea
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