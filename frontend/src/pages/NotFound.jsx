import { Link } from 'react-router-dom'
import { Home, Zap } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-black">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full blur-3xl bg-[rgba(255,215,0,0.08)]"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full blur-3xl bg-[rgba(0,0,0,0.2)]"></div>
      </div>
      <div className="relative text-center">
        <div className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6 bg-gradient-to-br from-[#FFD700] via-[#FFD700] to-white shadow-[0_10px_15px_-3px_rgba(255,215,0,0.4),0_4px_6px_-4px_rgba(255,215,0,0.4)]">
          <Zap className="w-8 h-8 text-black" />
        </div>
        <h1 className="text-7xl font-bold brand-gradient mb-3">404</h1>
        <p className="text-sm mb-8 text-[rgba(200,200,200,0.5)]">This page doesn't exist</p>
        <Link to="/" className="btn-primary inline-flex items-center gap-2 h-10 px-6">
          <Home className="w-4 h-4" /> Go Home
        </Link>
      </div>
    </div>
  )
}
