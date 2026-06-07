import { useState, useEffect } from 'react'
import API from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { FileText, Plus, Upload, Clock, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Assignments() {
  const { user } = useAuth()
  const [assignments, setAssignments] = useState([])
  const [courses, setCourses] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [submitting, setSubmitting] = useState({})
  const [form, setForm] = useState({ course_id: '', title: '', description: '', due_date: '', total_points: 100 })

  const isLecturer = user?.role === 'lecturer' || user?.role === 'admin'

  useEffect(() => {
    API.get('/assignments').then(r => setAssignments(r.data.assignments || [])).catch(() => {})
    if (isLecturer) {
      API.get('/lecturer/courses').then(r => setCourses(r.data.data || [])).catch(() => {})
    }
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await API.post('/assignments', form)
      toast.success('Assignment created!')
      setShowForm(false)
      setForm({ course_id: '', title: '', description: '', due_date: '', total_points: 100 })
      const r = await API.get('/assignments')
      setAssignments(r.data.assignments || [])
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create')
    }
  }

  const handleSubmit = async (assignmentId) => {
    const file = submitting[assignmentId]?.file
    if (!file) return toast.error('Please select a file')
    try {
      await API.post(`/assignments/${assignmentId}/submit`, { file_url: URL.createObjectURL(file), submission_text: '' })
      toast.success('Submitted successfully!')
      setSubmitting({ ...submitting, [assignmentId]: { ...submitting[assignmentId], show: false } })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed')
    }
  }

  const getStatus = (a) => {
    if (a.submission_count > 0) return { label: 'Submitted', className: 'text-amber-400', bgClass: 'bg-amber-500/15' }
    if (new Date(a.due_date) < new Date()) return { label: 'Overdue', className: 'text-red-400', bgClass: 'bg-red-500/15' }
    return { label: 'Pending', className: 'text-amber-400', bgClass: 'bg-amber-500/15' }
  }

  return (
    <>
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold brand-gradient">Assignments</h1>
          <p className="text-sm mt-0.5 text-white/40">Manage course assignments</p>
        </div>
        {isLecturer && (
          <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2 text-sm h-9 px-4">
            <Plus className="w-4 h-4" /> New Assignment
          </button>
        )}
      </div>

      {showForm && isLecturer && (
        <form onSubmit={handleCreate} className="glass-card p-5 space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-[#FFD700]" />
            <h3 className="text-sm font-semibold text-white">Create Assignment</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs block mb-1 text-white/50">Course *</label>
              <select value={form.course_id} onChange={(e) => setForm({ ...form, course_id: e.target.value })} className="input-field" required>
                <option value="">Select course</option>
                {courses.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.code})</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs block mb-1 text-white/50">Title *</label>
              <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input-field" required />
            </div>
            <div>
              <label className="text-xs block mb-1 text-white/50">Due Date *</label>
              <input type="datetime-local" value={form.due_date} onChange={(e) => setForm({ ...form, due_date: e.target.value })}
                className="input-field" required />
            </div>
            <div>
              <label className="text-xs block mb-1 text-white/50">Total Points</label>
              <input type="number" value={form.total_points} onChange={(e) => setForm({ ...form, total_points: e.target.value })}
                className="input-field" />
            </div>
          </div>
          <div>
            <label className="text-xs block mb-1 text-white/50">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field" rows="3" />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary text-sm h-9 px-5">Create Assignment</button>
            <button type="button" onClick={() => setShowForm(false)}
              className="px-4 h-9 text-sm text-white/50 hover:text-white transition-colors">Cancel</button>
          </div>
        </form>
      )}

      {assignments.length === 0 ? (
        <div className="glass-card text-center py-16">
          <FileText className="w-12 h-12 mx-auto mb-3 text-[#FFD700]/15" />
          <p className="text-sm text-white/30">No assignments yet</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {assignments.map((a) => (
            <div key={a.id} className="glass-card p-5 flex items-start justify-between gap-4 hover-card">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-white">{a.title}</h3>
                  {!isLecturer && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${getStatus(a).className} ${getStatus(a).bgClass}`}>
                      {getStatus(a).label}
                    </span>
                  )}
                </div>
                <p className="text-sm line-clamp-1 text-white/50">{a.description}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-white/40">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(a.due_date).toLocaleDateString()}</span>
                  <span>{a.total_points || 100} pts</span>
                  {a.course_name && <span>{a.course_name}</span>}
                </div>
              </div>
              {!isLecturer && (
                <div className="shrink-0">
                  {submitting[a.id]?.show ? (
                    <div className="flex items-center gap-2">
                      <input type="file" onChange={(e) => setSubmitting({ ...submitting, [a.id]: { ...submitting[a.id], file: e.target.files[0] } })}
                        className="text-xs text-white/40 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-xs file:bg-[rgba(255,215,0,0.2)] file:text-black" />
                      <button onClick={() => handleSubmit(a.id)} className="btn-primary text-xs px-3 py-1.5 h-8">Submit</button>
                      <button onClick={() => setSubmitting({ ...submitting, [a.id]: { ...submitting[a.id], show: false } })}
                        className="text-xs text-white/40 hover:text-white">Cancel</button>
                    </div>
                  ) : (
                    <button onClick={() => setSubmitting({ ...submitting, [a.id]: { show: true } })}
                      className="btn-primary text-sm flex items-center gap-2 h-9 px-4">
                      <Upload className="w-4 h-4" /> Submit
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
    </>
  )
}
