import { useState, useEffect } from 'react'
import API from '../api/axios'
import { Users as UsersIcon, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    API.get('/admin/users')
      .then(r => setUsers(r.data.data || r.data.users || []))
      .catch(() => toast.error('Failed to load users'))
      .finally(() => setLoading(false))
  }, [])

  const changeRole = async (userId, newRole) => {
    try {
      await API.put(`/admin/users/${userId}/role`, { role: newRole })
      toast.success('Role updated')
      const r = await API.get('/admin/users')
      setUsers(r.data.data || r.data.users || [])
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed')
    }
  }

  const deleteUser = async (userId) => {
    if (!confirm('Are you sure you want to delete this user?')) return
    try {
      await API.delete(`/admin/users/${userId}`)
      toast.success('User deleted')
      setUsers(users.filter(u => u.id !== userId))
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed')
    }
  }

  if (loading) {
    return <div className="flex items-center justify-center py-20 text-sm text-[rgba(200,200,200,0.4)]">Loading users...</div>
  }

  return (
    <>
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl lg:text-2xl font-bold brand-gradient">User Management</h1>
        <p className="text-sm mt-0.5 text-[rgba(200,200,200,0.4)]">Manage all platform users</p>
      </div>

      {users.length === 0 ? (
        <div className="glass-card text-center py-16">
          <UsersIcon className="w-12 h-12 mx-auto mb-3 text-[rgba(255,215,0,0.15)]" />
          <p className="text-sm text-[rgba(200,200,200,0.3)]">No users found</p>
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[rgba(255,215,0,0.08)]">
                  <th className="text-left p-4 text-xs font-medium tracking-wide uppercase text-[rgba(200,200,200,0.5)]">User</th>
                  <th className="text-left p-4 text-xs font-medium tracking-wide uppercase text-[rgba(200,200,200,0.5)]">Email</th>
                  <th className="text-left p-4 text-xs font-medium tracking-wide uppercase text-[rgba(200,200,200,0.5)]">Role</th>
                  <th className="text-right p-4 text-xs font-medium tracking-wide uppercase text-[rgba(200,200,200,0.5)]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b transition-colors hover:bg-[rgba(255,215,0,0.03)] border-[rgba(255,215,0,0.04)]">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold bg-gradient-to-br from-[#FFD700] via-[#FFD700] to-[#ffffff] text-black">
                          {u.full_name?.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-white">{u.full_name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-[rgba(200,200,200,0.5)]">{u.email}</td>
                    <td className="p-4">
                      <select value={u.role} onChange={(e) => changeRole(u.id, e.target.value)}
                        className={`px-2.5 py-1 rounded-lg border-0 cursor-pointer font-medium text-[11px] text-[#FFD700] ${u.role === 'admin' ? 'bg-[rgba(255,215,0,0.2)]' : 'bg-[rgba(255,215,0,0.15)]'}`}>
                        <option value="student" className="bg-black text-white">Student</option>
                        <option value="lecturer" className="bg-black text-white">Lecturer</option>
                        <option value="admin" className="bg-black text-white">Admin</option>
                      </select>
                    </td>
                    <td className="p-4 text-right">
                      <button onClick={() => deleteUser(u.id)}
                        className="p-2 rounded-lg transition-all text-[rgba(248,113,113,0.5)] hover:text-[#f87171] hover:bg-[rgba(239,68,68,0.1)]">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
    </>
  )
}
