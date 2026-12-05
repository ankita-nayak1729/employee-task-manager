# Employee Task Manager

A role-based task management web app built with React. An Admin can create tasks and assign them to employees. Employees can accept tasks and mark them as completed or failed. Data is saved in the browser using localStorage.

**Live demo:** https://employee-task-manager-sand.vercel.app

## Features

- Separate Admin and Employee login
- Login stays after a page refresh, and Log out works
- Admin can create a task and assign it to an employee
- Admin can see every employee's task counts
- Employee sees their own tasks and live counts (New, Accepted, Completed, Failed)
- Employee can accept a task and mark it completed or failed

## Tech Stack

- React (Vite)
- Context API
- Tailwind CSS
- localStorage

## Screenshots

![Login](screenshots/login.png)
![Admin Dashboard](screenshots/admin.png)
![Employee Dashboard](screenshots/employee.png)

## Demo Login Details

- Admin: admin@example.com / 123
- Employee: employee1@example.com / 123
- Employee: employee2@example.com / 123
- Employee: employee3@example.com / 123

## Run Locally

    git clone https://github.com/ankita-nayak1729/employee-task-manager.git
    cd employee-task-manager
    npm install
    npm run dev

## Note

This is a demo project. Passwords are stored in plain text in localStorage, which is not safe for a real application. A real version would use a backend with proper authentication.