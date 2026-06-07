import { useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../api/axios'
import toast from 'react-hot-toast'
import GildedNetwork from '../components/GildedNetwork'

export default function Register() {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ full_name: '', email: '', password: '', role: 'student' })
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.full_name || !form.email || !form.password) {
      return toast.error('Please fill in required fields')
    }
    setLoading(true)
    try {
      await API.post('/auth/register', form)
      toast.success('Account created! You can now sign in.')
      window.location.href = '/login'
    } catch (err) {
      toast.error(err.response?.data?.error || err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-viewport-wrapper">
      <GildedNetwork />
      <div className="ticks"></div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-32 rounded-full w-[500px] h-[500px] bg-[rgba(255,215,0,0.04)] blur-[120px]"></div>
        <div className="absolute bottom-1/4 -left-32 rounded-full w-[400px] h-[400px] bg-[rgba(50,205,50,0.03)] blur-[100px]"></div>
      </div>

      <div className="auth-box-container">
        <div className="auth-header-block">
          <div className="auth-logo-symbol">✦</div>
          <h1 className="auth-gradient-title">Create Account</h1>
          <p className="auth-subtitle">
            Join the UCC platform network to access courses, assignments, and collaboration tools.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-card-panel">
          <div className="auth-field-stack">
            <div className="form-field">
              <label className="form-label">Full Name *</label>
              <div className="input-wrapper">
                <div className="input-with-icon-wrapper">
                  <span className="input-field-icon">👤</span>
                  <input type="text" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    className="input-field" placeholder="John Doe" disabled={loading} />
                </div>
              </div>
            </div>
            <div className="form-field">
              <label className="form-label">Email *</label>
              <div className="input-wrapper">
                <div className="input-with-icon-wrapper">
                  <span className="input-field-icon">✉</span>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-field" placeholder="you@example.com" disabled={loading} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="form-field">
                <label className="form-label">Password *</label>
                <div className="input-wrapper">
                  <div className="input-with-icon-wrapper">
                    <span className="input-field-icon">🔒</span>
                    <input type={showPassword ? 'text' : 'password'} value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      className="input-field" placeholder="Min. 6" disabled={loading} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors text-sm text-[rgba(255,215,0,0.35)] hover:text-[#FFD700] z-[2]"
                      style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                      {showPassword ? '🙈' : '👁'}
                    </button>
                  </div>
                </div>
              </div>
              <div className="form-field">
                <label className="form-label">Role</label>
                <div className="input-wrapper">
                  <div className="input-with-icon-wrapper">
                    <span className="input-field-icon">🎓</span>
                    <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="input-field pl-[2.75rem]" disabled={loading}>
                      <option value="student">Student</option>
                      <option value="lecturer">Lecturer</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 h-12 text-base mt-6">
            {loading && <div className="w-4 h-4 border-2 rounded-full animate-spin border-[rgba(0,0,0,0.2)] border-t-[#000000]"></div>}
            {loading ? 'Creating account...' : 'Create Account ➔'}
          </button>

          <div className="mt-6 text-center">
            <p className="text-sm text-[rgba(200,200,200,0.35)]">
              Already have an account?{' '}
              <Link to="/login" className="transition-colors font-semibold text-[#FFD700] hover:text-[#32CD32]">Sign In</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
