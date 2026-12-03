const employees = [
  {
    id: 1,
    firstName: 'Aarav',
    email: 'employee1@example.com',
    password: '123',
    taskCounts: { newTask: 1, active: 1, completed: 1, failed: 1 },
    tasks: [
      { title: 'Design login page', description: 'Create the login screen layout.', date: '2026-12-05', category: 'Design', newTask: true, active: false, completed: false, failed: false },
      { title: 'Fix header bug', description: 'Log out button is misaligned.', date: '2026-12-06', category: 'Development', newTask: false, active: true, completed: false, failed: false },
      { title: 'Write test cases', description: 'Test the form validation.', date: '2026-12-02', category: 'Testing', newTask: false, active: false, completed: true, failed: false },
      { title: 'Update documentation', description: 'Add setup steps to the README.', date: '2026-12-01', category: 'Docs', newTask: false, active: false, completed: false, failed: true },
    ],
  },
  {
    id: 2,
    firstName: 'Diya',
    email: 'employee2@example.com',
    password: '123',
    taskCounts: { newTask: 2, active: 1, completed: 1, failed: 0 },
    tasks: [
      { title: 'Prepare presentation', description: 'Make slides for the team meeting.', date: '2026-12-07', category: 'Meeting', newTask: true, active: false, completed: false, failed: false },
      { title: 'Review pull request', description: 'Check the new dashboard code.', date: '2026-12-08', category: 'Development', newTask: true, active: false, completed: false, failed: false },
      { title: 'Update database', description: 'Add the new employee records.', date: '2026-12-04', category: 'Database', newTask: false, active: true, completed: false, failed: false },
      { title: 'Client email', description: 'Reply to the pending client query.', date: '2026-12-02', category: 'Support', newTask: false, active: false, completed: true, failed: false },
    ],
  },
  {
    id: 3,
    firstName: 'Kabir',
    email: 'employee3@example.com',
    password: '123',
    taskCounts: { newTask: 0, active: 1, completed: 2, failed: 0 },
    tasks: [
      { title: 'Create API endpoint', description: 'Build the endpoint for tasks.', date: '2026-12-06', category: 'Development', newTask: false, active: true, completed: false, failed: false },
      { title: 'Design icons', description: 'Make icons for the dashboard.', date: '2026-12-03', category: 'Design', newTask: false, active: false, completed: true, failed: false },
      { title: 'Clean old files', description: 'Remove unused project files.', date: '2026-12-01', category: 'Maintenance', newTask: false, active: false, completed: true, failed: false },
    ],
  },
]

const admin = [
  {
    id: 1,
    email: 'admin@example.com',
    password: '123',
  },
]

export const setLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees))
  localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem('employees'))
  const admin = JSON.parse(localStorage.getItem('admin'))
  return { employees, admin }
}