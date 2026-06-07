import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { BookOpen, FileText, Users, CheckCircle, MessageSquare, Bell, ArrowRight, Sparkles, BarChart } from 'lucide-react'

export default function LecturerDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)

  useEffect(() => {
    API.get('/dashboard/stats').then(r => setStats(r.data.data)).catch(() => {})
  }, [])

  const statCards = [
    { icon: BookOpen, label: 'Courses', value: stats?.myCourses || 0, color: '#FFD700', bg: 'rgba(255,215,0,0.12)' },
    { icon: FileText, label: 'Assignments', value: stats?.myAssignments || stats?.assignments || 0, color: '#FFD700', bg: 'rgba(255,215,0,0.12)' },
    { icon: Users, label: 'Students', value: stats?.students || 0, color: '#FFD700', bg: 'rgba(255,215,0,0.12)' },
    { icon: CheckCircle, label: 'Submissions', value: stats?.submissions || 0, color: '#FFD700', bg: 'rgba(255,215,0,0.12)' },
  ]

  const quickActions = [
    { label: 'Assignments', path: '/lecturer/assignments', icon: FileText },
    { label: 'Messages', path: '/lecturer/chat', icon: MessageSquare },
    { label: 'Rooms', path: '/lecturer/rooms', icon: BarChart },
    { label: 'Updates', path: '/lecturer/announcements', icon: Bell },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold brand-gradient">Lecturer Overview</h1>
          <p className="text-sm mt-0.5 text-[rgba(200,200,200,0.4)]">{user?.full_name} · Lecturer</p>
        </div>
        <Sparkles className="w-5 h-5 text-[rgba(255,215,0,0.5)]" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {statCards.map((card) => (
          <div key={card.label} className="glass-card p-4 stat-card">
            <div className="p-2 rounded-xl inline-block mb-3" style={{ backgroundColor: card.bg }}>
              <card.icon className="w-4.5 h-4.5" style={{ color: card.color }} />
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

      <div className="glass-card p-5">
        <h2 className="text-sm font-semibold mb-3 text-[rgba(240,253,244,0.8)]">Quick Overview</h2>
        <p className="text-sm text-[rgba(200,200,200,0.4)]">Grade submissions and manage courses from the navigation.</p>
        <button onClick={() => navigate('/lecturer/assignments')}
          className="mt-3 btn-primary inline-flex items-center gap-1.5 text-xs">
          View assignments <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  )
}
