import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { Users, BookOpen, FileText, MessageSquare, TrendingUp, Bell, Activity, Sparkles, ArrowRight, Shield } from 'lucide-react'

export default function AdminDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [recentUsers, setRecentUsers] = useState([])

  useEffect(() => {
    API.get('/dashboard/stats').then(r => setStats(r.data.data)).catch(() => {})
    API.get('/admin/users').then(r => setRecentUsers((r.data.data || r.data.users || []).slice(0, 4))).catch(() => {})
  }, [])

  const statCards = [
    { icon: Users, label: 'Total Users', value: (stats?.students || 0) + (stats?.lecturers || 0), color: '#FFD700', bg: 'rgba(255,215,0,0.12)' },
    { icon: BookOpen, label: 'Courses', value: stats?.courses || 0, color: '#FFD700', bg: 'rgba(255,215,0,0.12)' },
    { icon: FileText, label: 'Assignments', value: stats?.assignments || 0, color: '#FFD700', bg: 'rgba(255,215,0,0.15)' },
    { icon: MessageSquare, label: 'Messages', value: stats?.messages || 0, color: '#FFD700', bg: 'rgba(255,215,0,0.12)' },
    { icon: TrendingUp, label: 'Submissions', value: stats?.submissions || 0, color: '#FFD700', bg: 'rgba(255,215,0,0.12)' },
    { icon: Activity, label: 'Active Now', value: stats?.activeUsers || 0, color: '#FFD700', bg: 'rgba(255,215,0,0.12)' },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold brand-gradient">Admin Overview</h1>
          <p className="text-sm mt-0.5 text-[rgba(200,200,200,0.4)]">{user?.full_name} · Administrator</p>
        </div>
        <Shield className="w-5 h-5 text-[rgba(255,215,0,0.5)]" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {statCards.map((card) => (
          <div key={card.label} className="glass-card p-4 stat-card">
            <div className="p-2 rounded-xl inline-block mb-3" style={{ background: card.bg }}>
              <card.icon className="w-4.5 h-4.5" style={{ color: card.color }} />
            </div>
            <p className="text-xl font-bold tracking-tight text-white">{card.value}</p>
            <p className="text-xs mt-0.5 text-[rgba(200,200,200,0.4)]">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[rgba(240,253,244,0.8)]">Quick Actions</h2>
            <Sparkles className="w-3.5 h-3.5 text-[rgba(255,215,0,0.3)]" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Manage Users', path: '/admin/users', icon: Users },
              { label: 'Updates', path: '/admin/announcements', icon: Bell },
              { label: 'Messages', path: '/admin/chat', icon: MessageSquare },
              { label: 'Groups', path: '/admin/groups', icon: Users },
            ].map((action) => (
              <button key={action.label} onClick={() => navigate(action.path)}
                className="action-btn border backdrop-blur-sm bg-gradient-to-br from-[rgba(255,215,0,0.2)] to-[rgba(255,215,0,0.1)] border-[rgba(255,215,0,0.2)] text-white">
                <action.icon className="w-4.5 h-4.5 mx-auto mb-1.5 opacity-80" />
                {action.label}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[rgba(240,253,244,0.8)]">Recent Users</h2>
            <Users className="w-3.5 h-3.5 text-[rgba(255,215,0,0.3)]" />
          </div>
          {recentUsers.length === 0 ? (
            <p className="text-sm py-6 text-center text-[rgba(200,200,200,0.3)]">No users yet</p>
          ) : (
            <div className="space-y-1.5">
              {recentUsers.map((u) => (
                <div key={u.id} className="flex items-center justify-between p-2.5 rounded-xl border bg-[rgba(255,255,255,0.02)] border-[rgba(255,215,0,0.06)]">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 bg-gradient-to-br from-[#FFD700] via-[#FFD700] to-[#ffffff] text-black">
                      {u.full_name?.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate text-white">{u.full_name}</p>
                      <p className="text-xs truncate text-[rgba(200,200,200,0.4)]">{u.email}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full shrink-0 font-medium text-[10px] text-[#FFD700]"
                    style={{
                      background: u.role === 'admin' ? 'rgba(255,215,0,0.2)' : 'rgba(255,215,0,0.15)',
                    }}>{u.role}</span>
                </div>
              ))}
            </div>
          )}
          <button onClick={() => navigate('/admin/users')}
            className="mt-2.5 flex items-center gap-1 text-xs text-[rgba(255,215,0,0.7)] hover:text-[#FFD700] transition-colors">
            View all <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  )
}
