import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import GildedNetwork from '../components/GildedNetwork'

export default function Login() {
  const { login, user, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })

  // Fix: Use useEffect for redirect instead of rendering during render
  useEffect(() => {
    if (user && !authLoading) {
      const role = user.role
      navigate(`/${role}/dashboard`, { replace: true })
    }
  }, [user, authLoading, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Better validation
    if (!form.email.trim()) {
      toast.error('Please enter your email')
      return
    }
    if (!form.password) {
      toast.error('Please enter your password')
      return
    }
    
    setLoading(true)
    try {
      const res = await login(form.email.trim(), form.password)
      
      if (res && res.user) {
        toast.success(`Welcome back, ${res.user.full_name || 'User'}!`)
        // The useEffect will handle navigation after user state updates
      } else {
        throw new Error('Invalid response from server')
      }
    } catch (err) {
      console.error('Login error:', err)
      
      // Better error messages
      if (err.response?.status === 401) {
        toast.error('Invalid email or password')
      } else if (err.response?.data?.error) {
        toast.error(err.response.data.error)
      } else if (err.response?.data?.message) {
        toast.error(err.response.data.message)
      } else if (err.request) {
        toast.error('Cannot connect to server. Please check if backend is running on port 5005')
      } else {
        toast.error('Login failed. Please try again')
      }
    } finally {
      setLoading(false)
    }
  }

  // Show loading state while checking authentication
  if (authLoading) {
    return (
      <div className="auth-viewport-wrapper">
        <GildedNetwork />
        <div className="ticks"></div>
        <div className="auth-box-container">
          <div className="glass-card p-8 text-center">
            <div className="w-12 h-12 border-4 border-[#FFD700] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white/60">Loading...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-viewport-wrapper">
      <GildedNetwork />
      <div className="ticks"></div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 rounded-full w-[500px] h-[500px] bg-[rgba(255,215,0,0.04)] blur-[120px]"></div>
        <div className="absolute bottom-1/4 -right-32 rounded-full w-[400px] h-[400px] bg-[rgba(50,205,50,0.03)] blur-[100px]"></div>
      </div>

      <div className="auth-box-container">
        <div className="auth-header-block">
          <div className="auth-logo-symbol">✦</div>
          <h1 className="auth-gradient-title">Welcome Back</h1>
          <p className="auth-subtitle">
            Sign in to your account to connect with the UCC network.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-card-panel">
          <div className="auth-field-stack">
            <div className="form-field">
              <label className="form-label">Email</label>
              <div className="input-wrapper">
                <div className="input-with-icon-wrapper">
                  <span className="input-field-icon">✉</span>
                  <input 
                    type="email" 
                    value={form.email} 
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-field" 
                    placeholder="you@example.com" 
                    disabled={loading}
                    autoComplete="email"
                  />
                </div>
              </div>
            </div>
            <div className="form-field">
              <label className="form-label">Password</label>
              <div className="input-wrapper">
                <div className="input-with-icon-wrapper">
                  <span className="input-field-icon">🔒</span>
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="input-field" 
                    placeholder="••••••••" 
                    disabled={loading}
                    autoComplete="current-password"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors text-sm hover:text-[#FFD700] text-[rgba(255,215,0,0.35)] z-[2]"
                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    {showPassword ? '🙈' : '👁'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className="btn-primary w-full flex items-center justify-center gap-2 h-12 text-base mt-6"
          >
            {loading && <div className="w-4 h-4 border-2 rounded-full animate-spin border-[rgba(0,0,0,0.2)] border-t-[#000000]"></div>}
            {loading ? 'Signing in...' : 'Authenticate ➔'}
          </button>

          <div className="mt-6 text-center">
            <p className="text-sm text-[rgba(200,200,200,0.35)]">
              New to the grid?{' '}
              <Link to="/register" className="transition-colors font-semibold text-[#FFD700] hover:text-[#32CD32]">
                Create an Account
              </Link>
            </p>
          </div>

          {/* Demo credentials for testing - remove in production */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mt-4 p-3 rounded-lg bg-[rgba(255,215,0,0.05)] border border-[rgba(255,215,0,0.1)]">
              <p className="text-xs text-center text-white/40 mb-2">Demo Credentials:</p>
              <div className="text-xs text-white/30 space-y-1 text-center">
                <p>📧 student@example.com / password123</p>
                <p>📧 lecturer@example.com / password123</p>
                <p>📧 admin@example.com / password123</p>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}