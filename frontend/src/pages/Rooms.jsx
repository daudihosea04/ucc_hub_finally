import { useState, useEffect } from 'react'
import API from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { DoorOpen, Plus, Calendar, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Rooms() {
  const { user } = useAuth()
  const [rooms, setRooms] = useState([])
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ name: '', description: '', start_time: '', end_time: '' })
  const isLecturer = user?.role === 'lecturer' || user?.role === 'admin'

  useEffect(() => {
    API.get('/rooms').then(r => setRooms(r.data.rooms || [])).catch(() => {})
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await API.post('/rooms', form)
      toast.success('Room created!')
      setShowCreate(false)
      setForm({ name: '', description: '', start_time: '', end_time: '' })
      const r = await API.get('/rooms')
      setRooms(r.data.rooms || [])
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed')
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold brand-gradient">Virtual Rooms</h1>
          <p className="text-sm mt-0.5 text-[rgba(200,200,200,0.4)]">Scheduled virtual classrooms</p>
        </div>
        {isLecturer && (
          <button onClick={() => setShowCreate(!showCreate)} className="btn-primary flex items-center gap-2 text-sm h-9 px-4">
            <Plus className="w-4 h-4" /> Create Room
          </button>
        )}
      </div>

      {showCreate && isLecturer && (
        <form onSubmit={handleCreate} className="glass-card p-5 space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-[#FFD700]" />
            <h3 className="text-sm font-semibold text-white">New Virtual Room</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-field" placeholder="Room name" required />
            <input type="text" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field" placeholder="Description" />
            <input type="datetime-local" value={form.start_time} onChange={(e) => setForm({ ...form, start_time: e.target.value })}
              className="input-field" />
            <input type="datetime-local" value={form.end_time} onChange={(e) => setForm({ ...form, end_time: e.target.value })}
              className="input-field" />
          </div>
          <button type="submit" className="btn-primary text-sm h-9 px-5">Create Room</button>
        </form>
      )}

      {rooms.length === 0 ? (
        <div className="glass-card text-center py-16">
          <DoorOpen className="w-12 h-12 mx-auto mb-3 text-[rgba(255,215,0,0.15)]" />
          <p className="text-sm text-[rgba(200,200,200,0.3)]">No virtual rooms available</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {rooms.map((room) => (
            <div key={room.id} className="glass-card p-5 hover-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-[rgba(255,215,0,0.4)] to-[rgba(0,0,0,0.5)]">
                  <DoorOpen className="w-4.5 h-4.5 text-[#FFD700]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium truncate text-white">{room.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full shrink-0 text-[10px] ${
                      room.status === 'active'
                        ? 'bg-[rgba(245,158,11,0.15)] text-[#fbbf24]'
                        : 'bg-[rgba(255,255,255,0.06)] text-[rgba(200,200,200,0.4)]'
                    }`}>{room.status || 'inactive'}</span>
                  </div>
                </div>
              </div>
              <p className="text-sm line-clamp-2 text-[rgba(200,200,200,0.5)]">{room.description || 'No description'}</p>
              {room.start_time && (
                <div className="flex items-center gap-1.5 text-xs mt-3 text-[rgba(200,200,200,0.4)]">
                  <Calendar className="w-3 h-3" />
                  {new Date(room.start_time).toLocaleDateString()} · {new Date(room.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
