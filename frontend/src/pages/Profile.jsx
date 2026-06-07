import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import API from '../api/axios'
import { Save, Edit3 } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Profile() {
  const { user } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    full_name: user?.full_name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    gender: user?.gender || '',
    location: user?.location || '',
    course: user?.course || ''
  })

  const handleSave = async () => {
    try {
      await API.put('/auth/profile', form)
      toast.success('Profile updated!')
      setEditing(false)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed')
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl lg:text-2xl font-bold brand-gradient">Profile</h1>
        <p className="text-sm mt-0.5 text-white/40">Manage your account information</p>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[rgba(255,215,0,0.08)]">
          <div className="glow-avatar w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold bg-gradient-to-br from-[#FFD700] via-[#32CD32] to-[#FFD700] text-black">
            {user?.full_name?.charAt(0)}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">{user?.full_name}</h2>
            <span className={`inline-block px-3 py-0.5 rounded-full font-medium mt-1 text-[11px] text-[#FFD700] ${user?.role === 'admin' ? 'bg-[rgba(255,215,0,0.2)]' : 'bg-[rgba(255,215,0,0.15)]'}`}>{user?.role}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs block mb-1 text-white/50">Full Name</label>
              <input type="text" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                disabled={!editing} className="input-field" />
            </div>
            <div>
              <label className="text-xs block mb-1 text-white/50">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                disabled={!editing} className="input-field" />
            </div>
            <div>
              <label className="text-xs block mb-1 text-white/50">Phone</label>
              <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                disabled={!editing} className="input-field" />
            </div>
            <div>
              <label className="text-xs block mb-1 text-white/50">Gender</label>
              <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}
                disabled={!editing} className="input-field">
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="text-xs block mb-1 text-white/50">Location</label>
              <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
                disabled={!editing} className="input-field" />
            </div>
            <div>
              <label className="text-xs block mb-1 text-white/50">Course</label>
              <input type="text" value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })}
                disabled={!editing} className="input-field" />
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[rgba(255,215,0,0.08)] flex gap-3">
          {editing ? (
            <>
              <button onClick={handleSave} className="btn-primary flex items-center gap-2 text-sm h-9 px-5">
                <Save className="w-4 h-4" /> Save Changes
              </button>
              <button onClick={() => setEditing(false)}
                className="px-4 h-9 text-sm text-white/50 hover:text-[#ffffff] transition-colors">Cancel</button>
            </>
          ) : (
            <button onClick={() => setEditing(true)} className="btn-primary flex items-center gap-2 text-sm h-9 px-5">
              <Edit3 className="w-4 h-4" /> Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
