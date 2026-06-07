import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { BookOpen, FileText, CheckCircle, TrendingUp, MessageSquare, Users, Bell, ArrowRight, Sparkles } from 'lucide-react'

export default function StudentDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [announcements, setAnnouncements] = useState([])
  const [assignments, setAssignments] = useState([])

  useEffect(() => {
    API.get('/dashboard/stats').then(r => setStats(r.data.data)).catch(() => {})
    API.get('/announcements').then(r => setAnnouncements(r.data.announcements || [])).catch(() => {})
    API.get('/assignments').then(r => setAssignments(r.data.assignments || [])).catch(() => {})
  }, [])

  const statCards = [
    { icon: BookOpen, label: 'Enrolled', value: stats?.enrolledCourses || stats?.courses || 0, color: '#FFD700', bg: 'rgba(255,215,0,0.12)' },
    { icon: FileText, label: 'Pending', value: stats?.pendingAssignments || 0, color: '#FFD700', bg: 'rgba(255,215,0,0.12)' },
    { icon: CheckCircle, label: 'Completed', value: stats?.submissions || 0, color: '#FFD700', bg: 'rgba(255,215,0,0.15)' },
    { icon: TrendingUp, label: 'Avg Grade', value: stats?.averageGrade || '--', color: '#FFD700', bg: 'rgba(255,215,0,0.12)' },
  ]

  const quickActions = [
    { label: 'Assignments', path: '/student/assignments', icon: FileText },
    { label: 'Messages', path: '/student/chat', icon: MessageSquare },
    { label: 'Groups', path: '/student/groups', icon: Users },
    { label: 'Updates', path: '/student/announcements', icon: Bell },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold brand-gradient">Another day to strike up</h1>
          <p className="text-sm mt-0.5 text-[rgba(200,200,200,0.4)]">{user?.full_name} · Student</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-[rgba(200,200,200,0.4)]">
          <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
          <span>Semester active</span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {statCards.map((card) => (
          <div key={card.label} className="glass-card p-4 stat-card">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 rounded-xl" style={{ backgroundColor: card.bg }}>
                <card.icon className="w-4.5 h-4.5" style={{ color: card.color }} />
              </div>
            </div>
            <p className="text-xl font-bold tracking-tight text-white">{card.value}</p>
            <p className="text-xs mt-0.5 text-[rgba(200,200,200,0.4)]">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {quickActions.map((action) => (
          <button key={action.label} onClick={() => navigate(action.path)}
            className="action-btn border backdrop-blur-sm bg-gradient-to-br from-[rgba(255,215,0,0.2)] to-[rgba(255,215,0,0.1)] border-[rgba(255,215,0,0.2)] text-white">
            <action.icon className="w-5 h-5 mx-auto mb-1.5 opacity-80" />
            {action.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-3">
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[rgba(240,253,244,0.8)]">Recent Updates</h2>
            <Bell className="w-3.5 h-3.5 text-[rgba(255,215,0,0.3)]" />
          </div>
          {announcements.length === 0 ? (
            <p className="text-sm py-6 text-center text-[rgba(200,200,200,0.3)]">No updates yet</p>
          ) : (
            <div className="space-y-1.5">
              {announcements.slice(0, 3).map((a) => (
                <div key={a.id} className="p-2.5 rounded-xl border bg-[rgba(255,255,255,0.02)] border-[rgba(255,215,0,0.06)]">
                  <div className="flex items-start gap-2.5">
                    <div className="w-1 h-1 rounded-full mt-2 shrink-0 pulse-dot bg-[#FFD700]"></div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate text-white">{a.title}</p>
                      <p className="text-xs mt-0.5 line-clamp-1 text-[rgba(200,200,200,0.4)]">{a.content?.substring(0, 80)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <button onClick={() => navigate('/student/announcements')}
            className="mt-2.5 flex items-center gap-1 text-xs hover:text-[#FFD700] transition-colors text-[rgba(255,215,0,0.7)]">
            View all <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[rgba(240,253,244,0.8)]">Assignments</h2>
            <FileText className="w-3.5 h-3.5 text-[rgba(255,215,0,0.3)]" />
          </div>
          {assignments.length === 0 ? (
            <p className="text-sm py-6 text-center text-[rgba(200,200,200,0.3)]">No assignments yet</p>
          ) : (
            <div className="space-y-1.5">
              {assignments.slice(0, 3).map((a) => (
                <div key={a.id} className="p-2.5 rounded-xl border bg-[rgba(255,255,255,0.02)] border-[rgba(255,215,0,0.06)]">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-white">{a.title}</p>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                      new Date(a.due_date) < new Date() ? 'bg-red-500/15 text-red-400' : 'bg-amber-500/15 text-amber-400'
                    }`}>
                      {new Date(a.due_date) < new Date() ? 'Late' : `${Math.ceil((new Date(a.due_date) - new Date()) / (1000*60*60*24))}d`}
                    </span>
                  </div>
                  <p className="text-xs mt-0.5 text-[rgba(200,200,200,0.4)]">Due {new Date(a.due_date).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}
          <button onClick={() => navigate('/student/assignments')}
            className="mt-2.5 flex items-center gap-1 text-xs hover:text-[#FFD700] transition-colors text-[rgba(255,215,0,0.7)]">
            View all <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  )
}
