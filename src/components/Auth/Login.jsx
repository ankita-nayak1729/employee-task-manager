import { useState } from 'react'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    console.log('Email:', email)
    console.log('Password:', password)
    setEmail('')
    setPassword('')
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gray-900">
      <div className="rounded-xl border-2 border-emerald-600 p-10">
        <form
          onSubmit={submitHandler}
          className="flex flex-col items-center justify-center"
        >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
            placeholder="Enter your email"
            className="rounded-full border-2 border-emerald-600 bg-transparent px-6 py-3 text-lg text-white outline-none placeholder:text-gray-400"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            type="password"
            placeholder="Enter password"
            className="mt-3 rounded-full border-2 border-emerald-600 bg-transparent px-6 py-3 text-lg text-white outline-none placeholder:text-gray-400"
          />
          <button className="mt-5 w-full rounded-full bg-emerald-600 px-6 py-3 text-lg text-white hover:bg-emerald-700">
            Log in
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login