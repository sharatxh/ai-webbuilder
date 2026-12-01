
import React, { useState } from 'react'
import LoginLeft from '../components/LoginLeft'
import { Link, useNavigate } from 'react-router-dom'
import {
  EyeIcon,
  EyeOffIcon,
  Loader2Icon,
  ArrowRightIcon,
  SparklesIcon,
} from 'lucide-react'
import { useAppContext } from '../context/AppContext'

const AuthPage = ({ mode }) => {
  const { login, register } = useAppContext()
  const navigate = useNavigate()

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const isLogin = mode === 'login'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (mode === 'login') {
        await login(email, password)
      } else {
        await register(name, email, password)
      }

      navigate('/')
    } catch (err) {
      setError(
        err.message ||
          (isLogin
            ? 'Invalid email or password'
            : 'Registration failed')
      )
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10'

  const labelClass =
    'mb-2 block text-xs font-medium text-zinc-700'

  return (
    <div className="flex min-h-screen bg-white font-sans text-zinc-900">
      <LoginLeft />

      <main className="flex flex-1 items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-[390px]">
          {/* Brand */}
          <div className="mb-9 flex items-center gap-2 lg:hidden">
            <img
              src="/logo.svg"
              alt="AI WebBuilder"
              className="size-7"
            />
            <span className="text-sm font-semibold tracking-tight">
              AI WebBuilder
            </span>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <SparklesIcon size={19} />
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">
              {isLogin ? 'Welcome back' : 'Create your account'}
            </h1>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              {isLogin
                ? 'Sign in to continue building your websites with AI.'
                : 'Get started and turn your ideas into websites.'}
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700"
            >
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label htmlFor="name" className={labelClass}>
                  Full name
                </label>

                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className={labelClass}>
                Email address
              </label>

              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="password" className={labelClass}>
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={
                    isLogin ? 'current-password' : 'new-password'
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  className={`${inputClass} pr-11`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                  className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-md p-1 text-zinc-400 transition hover:text-zinc-700"
                >
                  {showPassword ? (
                    <EyeOffIcon size={17} />
                  ) : (
                    <EyeIcon size={17} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2Icon size={16} className="animate-spin" />
                  Please wait...
                </>
              ) : (
                <>
                  {isLogin ? 'Sign in' : 'Create account'}
                  <ArrowRightIcon size={16} />
                </>
              )}
            </button>
          </form>

          {/* Switch mode */}
          <div className="mt-8 border-t border-zinc-100 pt-6 text-center">
            <p className="text-sm text-zinc-500">
              {isLogin
                ? 'New to AI WebBuilder?'
                : 'Already have an account?'}{' '}
              <Link
                to={isLogin ? '/register' : '/login'}
                className="font-semibold text-indigo-600 transition hover:text-indigo-700"
              >
                {isLogin ? 'Create an account' : 'Sign in'}
              </Link>
            </p>
          </div>

          <p className="mt-8 text-center text-[10px] text-zinc-400">
            AI WebBuilder · Build something great
          </p>
        </div>
      </main>
    </div>
  )
}

export default AuthPage
