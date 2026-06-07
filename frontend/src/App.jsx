import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from './pages/StudentDashboard'
import LecturerDashboard from './pages/LecturerDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Assignments from './pages/Assignments'
import Chat from './pages/Chat'
import Groups from './pages/Groups'
import Rooms from './pages/Rooms'
import Announcements from './pages/Announcements'
import Users from './pages/Users'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'

// Loading component for better UX
function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[#FFD700] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-white/60">Loading...</p>
      </div>
    </div>
  )
}

function DashboardPage() {
  const { user, loading } = useAuth()
  
  if (loading) return <LoadingSpinner />
  if (!user) return <Navigate to="/login" replace />
  
  const dashboards = {
    student: <StudentDashboard />,
    lecturer: <LecturerDashboard />,
    admin: <AdminDashboard />
  }
  return dashboards[user.role] || <StudentDashboard />
}

function PageWrapper({ children }) {
  return <Layout>{children}</Layout>
}

export default function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Redirects */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      
      {/* Unified dashboard route - handles all roles */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <PageWrapper>
              <DashboardPage />
            </PageWrapper>
          </ProtectedRoute>
        } 
      />
      
      {/* Student routes */}
      <Route path="/student/dashboard" element={
        <ProtectedRoute allowedRoles={['student']}>
          <PageWrapper><StudentDashboard /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/student/assignments" element={
        <ProtectedRoute allowedRoles={['student']}>
          <PageWrapper><Assignments /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/student/chat" element={
        <ProtectedRoute allowedRoles={['student']}>
          <PageWrapper><Chat /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/student/groups" element={
        <ProtectedRoute allowedRoles={['student']}>
          <PageWrapper><Groups /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/student/rooms" element={
        <ProtectedRoute allowedRoles={['student']}>
          <PageWrapper><Rooms /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/student/announcements" element={
        <ProtectedRoute allowedRoles={['student']}>
          <PageWrapper><Announcements /></PageWrapper>
        </ProtectedRoute>
      } />
      
      {/* Lecturer routes */}
      <Route path="/lecturer/dashboard" element={
        <ProtectedRoute allowedRoles={['lecturer']}>
          <PageWrapper><LecturerDashboard /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/lecturer/assignments" element={
        <ProtectedRoute allowedRoles={['lecturer']}>
          <PageWrapper><Assignments /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/lecturer/chat" element={
        <ProtectedRoute allowedRoles={['lecturer']}>
          <PageWrapper><Chat /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/lecturer/groups" element={
        <ProtectedRoute allowedRoles={['lecturer']}>
          <PageWrapper><Groups /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/lecturer/rooms" element={
        <ProtectedRoute allowedRoles={['lecturer']}>
          <PageWrapper><Rooms /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/lecturer/announcements" element={
        <ProtectedRoute allowedRoles={['lecturer']}>
          <PageWrapper><Announcements /></PageWrapper>
        </ProtectedRoute>
      } />
      
      {/* Admin routes */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <PageWrapper><AdminDashboard /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <PageWrapper><Users /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/admin/announcements" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <PageWrapper><Announcements /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/admin/chat" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <PageWrapper><Chat /></PageWrapper>
        </ProtectedRoute>
      } />
      <Route path="/admin/groups" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <PageWrapper><Groups /></PageWrapper>
        </ProtectedRoute>
      } />
      
      {/* Shared routes */}
      <Route path="/profile" element={
        <ProtectedRoute>
          <PageWrapper><Profile /></PageWrapper>
        </ProtectedRoute>
      } />
      
      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}