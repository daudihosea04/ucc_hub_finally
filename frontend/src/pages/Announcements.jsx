import { useState, useEffect } from 'react'
import API from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { Megaphone, Plus, Bell, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Announcements() {
  const { user } = useAuth()
  const [announcements, setAnnouncements] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', target_role: 'all', priority: 'normal' })
  const canPost = user?.role === 'admin' || user?.role === 'lecturer'

  useEffect(() => {
    API.get('/announcements').then(r => setAnnouncements(r.data.announcements || [])).catch(() => {})
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await API.post('/announcements', form)
      toast.success('Announcement posted!')
      setShowForm(false)
      setForm({ title: '', content: '', target_role: 'all', priority: 'normal' })
      const r = await API.get('/announcements')
      setAnnouncements(r.data.announcements || [])
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed')
    }
  }

  const priorityConfig = {
    urgent: { className: 'text-red-400', bgClass: 'bg-red-400/15', iconClass: 'text-red-400' },
    high: { className: 'text-amber-400', bgClass: 'bg-amber-400/15', iconClass: 'text-amber-400' },
    normal: { className: 'text-[#FFD700]', bgClass: 'bg-[#FFD700]/15', iconClass: 'text-[#FFD700]' },
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold brand-gradient">Announcements</h1>
          <p className="text-sm mt-0.5 text-white/40">Stay informed with the latest updates</p>
        </div>
        {canPost && (
          <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2 text-sm h-9 px-4">
            <Plus className="w-4 h-4" /> New Update
          </button>
        )}
      </div>

      {showForm && canPost && (
        <form onSubmit={handleCreate} className="glass-card p-5 space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-[#FFD700]" />
            <h3 className="text-sm font-semibold text-white">Post Announcement</h3>
          </div>
          <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="input-field" placeholder="Title" required />
          <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="input-field" placeholder="Content" rows="4" required />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs block mb-1 text-white/50">Target Audience</label>
              <select value={form.target_role} onChange={(e) => setForm({ ...form, target_role: e.target.value })} className="input-field">
                <option value="all">All Users</option>
                <option value="student">Students</option>
                <option value="lecturer">Lecturers</option>
              </select>
            </div>
            <div>
              <label className="text-xs block mb-1 text-white/50">Priority</label>
              <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="input-field">
                <option value="normal">Normal</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn-primary text-sm h-9 px-5">Post Announcement</button>
        </form>
      )}

      {announcements.length === 0 ? (
        <div className="glass-card text-center py-16">
          <Megaphone className="w-12 h-12 mx-auto mb-3 text-[rgba(255,215,0,0.15)]" />
          <p className="text-sm text-white/30">No announcements yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {announcements.map((a) => {
            const p = priorityConfig[a.priority] || priorityConfig.normal
            return (
              <div key={a.id} className="glass-card p-5 hover-card">
                <div className="flex items-start gap-3.5">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${p.bgClass}`}>
                    <Bell className={`w-4.5 h-4.5 ${p.iconClass}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-medium text-white">{a.title}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] ${p.className} ${p.bgClass}`}>{a.priority}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-white/60">{a.content}</p>
                    <div className="flex items-center gap-3 mt-2.5 text-[11px] text-white/30">
                      <span>By {a.created_by_name || 'Unknown'}</span>
                      <span className="w-1 h-1 rounded-full bg-[#FFD700]/15"></span>
                      <span>{new Date(a.created_at).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
