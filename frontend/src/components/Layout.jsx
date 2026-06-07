import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard, MessageSquare, BookOpen, Megaphone, Users,
  DoorOpen, UserCircle, LogOut, Menu, X, Bell, Search
} from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

const linkGroups = {
  student: [
    { to: '/student/dashboard', icon: LayoutDashboard, label: 'Overview' },
    { to: '/student/assignments', icon: BookOpen, label: 'Assignments' },
    { to: '/student/chat', icon: MessageSquare, label: 'Messages' },
    { to: '/student/groups', icon: Users, label: 'Groups' },
    { to: '/student/rooms', icon: DoorOpen, label: 'Rooms' },
    { to: '/student/announcements', icon: Megaphone, label: 'Updates' },
  ],
  lecturer: [
    { to: '/lecturer/dashboard', icon: LayoutDashboard, label: 'Overview' },
    { to: '/lecturer/assignments', icon: BookOpen, label: 'Assignments' },
    { to: '/lecturer/chat', icon: MessageSquare, label: 'Messages' },
    { to: '/lecturer/groups', icon: Users, label: 'Groups' },
    { to: '/lecturer/rooms', icon: DoorOpen, label: 'Rooms' },
    { to: '/lecturer/announcements', icon: Megaphone, label: 'Updates' },
  ],
  admin: [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Overview' },
    { to: '/admin/users', icon: Users, label: 'Users' },
    { to: '/admin/announcements', icon: Megaphone, label: 'Updates' },
    { to: '/admin/chat', icon: MessageSquare, label: 'Messages' },
    { to: '/admin/groups', icon: Users, label: 'Groups' },
  ],
}

export default function Layout({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)

  useEffect(() => {
    const handleClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const links = linkGroups[user?.role] || linkGroups.student

  return (
    <div className="min-h-screen flex bg-black">
      <style>{`.search-placeholder::placeholder { color: rgba(200,200,200,0.5); }`}</style>
      <aside className={`fixed inset-y-0 left-0 z-50 w-60 aurum-sidebar transform transition-all duration-300 lg:translate-x-0 lg:static lg:inset-auto ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="aurum-brand">
          <span className="aurum-logo-dot"></span>
          <span className="aurum-brand-text">Connect Hub</span>
        </div>
        <div className="aurum-sidebar-label">Navigation</div>

        <nav className="flex-1 min-h-0 space-y-0.5 overflow-y-auto scrollbar-thin">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to.endsWith('/dashboard')}
              className="nav-link"
              onClick={() => setSidebarOpen(false)}>
              <link.icon className="w-4 h-4" />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="relative pt-4 mt-auto border-t border-[#0d0d0d]">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full border border-[rgba(255,215,0,0.2)] flex items-center justify-center text-xs font-bold bg-[rgba(255,215,0,0.08)] text-[#FFD700]">
              {user?.full_name?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate text-white/80">{user?.full_name}</p>
              <p className="capitalize text-[10px] text-[rgba(200,200,200,0.45)]">{user?.role}</p>
            </div>
            <button onClick={() => { logout(); setSidebarOpen(false) }}
              className="hover:text-[#FFD700] transition-colors p-1 rounded-lg hover:bg-[rgba(255,215,0,0.04)] text-[rgba(200,200,200,0.3)]">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-h-screen">
        <div className="aurum-ticks"></div>

        <header className="sticky top-0 z-40 backdrop-blur-xl border-b border-[rgba(255,215,0,0.06)] px-4 lg:px-5 bg-[rgba(0,0,0,0.85)]">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <button onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:text-[#ffffff] hover:bg-[rgba(255,215,0,0.04)] transition-colors text-[rgba(200,200,200,0.45)]">
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[rgba(255,215,0,0.2)]" />
                <input type="text" placeholder="Search anything..."
                  className="w-56 lg:w-72 h-9 pl-9 pr-3 border rounded-xl text-sm focus:outline-none focus:border-[rgba(255,215,0,0.2)] focus:bg-[rgba(0,0,0,0.5)] transition-all search-placeholder bg-[rgba(0,0,0,0.4)] border-[#0d0d0d] text-[rgba(200,200,200,0.5)] font-['Inter']" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="relative w-9 h-9 flex items-center justify-center rounded-lg hover:text-[#FFD700] hover:bg-[rgba(255,215,0,0.04)] transition-colors text-[rgba(200,200,200,0.45)]">
                <Bell className="w-4.5 h-4.5" />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full pulse-dot bg-[#FFD700]"></span>
              </button>

              <div className="relative" ref={profileRef}>
                <button onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2.5 ml-1 p-1.5 rounded-xl hover:bg-[rgba(255,215,0,0.04)] transition-colors">
                  <div className="glow-avatar w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-gradient-to-br from-[#FFD700] via-[#32CD32] to-[#FFD700] text-black">
                    {user?.full_name?.charAt(0) || 'U'}
                  </div>
                  <div className="hidden lg:block text-left">
                    <p className="text-xs font-medium leading-tight text-white/80">{user?.full_name}</p>
                    <p className="capitalize text-[10px] text-[rgba(200,200,200,0.45)]">{user?.role}</p>
                  </div>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-48 backdrop-blur-xl border border-[rgba(255,215,0,0.08)] rounded-xl shadow-2xl py-1.5 z-50 overflow-hidden bg-[#0d0d0d]">
                    <div className="px-3 py-2 border-b border-[rgba(255,215,0,0.06)]">
                      <p className="text-sm font-medium text-white">{user?.full_name}</p>
                      <p className="text-xs text-[rgba(200,200,200,0.45)]">{user?.email}</p>
                    </div>
                    <button onClick={() => { navigate('/profile'); setProfileOpen(false) }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:text-[#ffffff] hover:bg-[rgba(255,215,0,0.04)] transition-colors text-[rgba(200,200,200,0.55)]">
                      <UserCircle className="w-4 h-4" /> Profile
                    </button>
                    <button onClick={() => { logout(); setProfileOpen(false) }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-sm transition-colors text-[rgba(248,113,113,0.5)] hover:text-[#f87171] hover:bg-[rgba(248,113,113,0.1)]">
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 overflow-auto animate-fade-in-up">
          {children}
        </main>
      </div>
    </div>
  )
}
