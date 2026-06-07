import { useState, useEffect } from 'react'
import API from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { Users, Plus, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Groups() {
  const { user } = useAuth()
  const [groups, setGroups] = useState([])
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ name: '', description: '' })

  useEffect(() => {
    API.get('/groups/my-groups').then(r => setGroups(r.data.groups || [])).catch(() => {})
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await API.post('/groups/create', form)
      toast.success('Group created!')
      setShowCreate(false)
      setForm({ name: '', description: '' })
      const r = await API.get('/groups/my-groups')
      setGroups(r.data.groups || [])
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed')
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold brand-gradient">Groups</h1>
          <p className="text-sm mt-0.5 text-white/40">Collaborate in project groups</p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="btn-primary flex items-center gap-2 text-sm h-9 px-4">
          <Plus className="w-4 h-4" /> Create Group
        </button>
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="glass-card p-5 space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-[#FFD700]" />
            <h3 className="text-sm font-semibold text-white">New Group</h3>
          </div>
          <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="input-field" placeholder="Group name" required />
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="input-field" placeholder="Description (optional)" rows="2" />
          <button type="submit" className="btn-primary text-sm h-9 px-5">Create</button>
        </form>
      )}

      {groups.length === 0 ? (
        <div className="glass-card text-center py-16">
          <Users className="w-12 h-12 mx-auto mb-3 text-[#FFD700]/15" />
          <p className="text-sm text-white/30">No groups yet. Create or join one!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {groups.map((g) => (
            <div key={g.id} className="glass-card p-5 hover-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-[rgba(255,215,0,0.4)] to-[rgba(0,0,0,0.5)]">
                  <Users className="w-4.5 h-4.5 text-[#FFD700]" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium truncate text-white">{g.name}</h3>
                  <p className="text-xs text-white/40">{g.member_count || 0} members</p>
                </div>
              </div>
              <p className="text-sm line-clamp-2 text-white/50">{g.description || 'No description'}</p>
              <p className="mt-3 text-[10px] text-white/30">Created by {g.creator_name || 'Unknown'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
