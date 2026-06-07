import { useState, useEffect, useRef } from 'react'
import { io } from 'socket.io-client'
import API from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { Send, MessageSquare, Sparkles } from 'lucide-react'

export default function Chat() {
  const { user } = useAuth()
  const [rooms, setRooms] = useState([])
  const [activeRoom, setActiveRoom] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const messagesEndRef = useRef(null)
  const socketRef = useRef(null)

  useEffect(() => {
    socketRef.current = io('/', { transports: ['polling', 'websocket'], path: '/socket.io' })
    API.get('/rooms').then(r => setRooms(r.data.rooms || [])).catch(() => {})
    return () => { socketRef.current?.disconnect(); socketRef.current = null }
  }, [])

  useEffect(() => {
    if (!socketRef.current) return
    socketRef.current.on('receive_message', (data) => {
      setMessages((prev) => [...prev, data])
    })
    return () => socketRef.current?.off('receive_message')
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const joinRoom = async (room) => {
    setActiveRoom(room)
    setMessages([])
    socketRef.current?.emit('join_room', room.id.toString())
    try {
      const res = await API.get(`/chat/${room.id}`)
      setMessages(res.data.messages || [])
    } catch (_) {}
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !activeRoom) return
    try {
      await API.post('/chat/send', { roomId: activeRoom.id, message: newMessage, role: user.role })
      setNewMessage('')
    } catch (_) {}
  }

  return (
    <div className="flex gap-4 max-w-6xl mx-auto h-[calc(100vh-8rem)]">
      <div className="w-64 lg:w-72 glass-card overflow-hidden flex-shrink-0">
        <div className="p-3.5 border-b border-[rgba(255,215,0,0.08)]">
          <h2 className="text-sm font-semibold flex items-center gap-2 text-white">
            <MessageSquare className="w-4 h-4 text-[#FFD700]" /> Rooms
          </h2>
        </div>
        <div className="overflow-y-auto h-full pb-20 scrollbar-thin">
          {rooms.map((room) => (
            <button key={room.id} onClick={() => joinRoom(room)}
              className={`w-full text-left p-3.5 border-b border-[rgba(255,215,0,0.03)] transition-all ${
                activeRoom?.id === room.id
                  ? 'border-l-2 border-l-[#FFD700] bg-[rgba(255,215,0,0.15)]'
                  : 'hover:bg-[rgba(255,255,255,0.02)]'
              }`}>
              <p className="text-sm font-medium text-white">{room.name}</p>
              <p className="text-xs mt-0.5 text-[rgba(200,200,200,0.4)]">{room.description || 'No description'}</p>
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 glass-card flex flex-col">
        {activeRoom ? (
          <>
            <div className="p-3.5 border-b border-[rgba(255,215,0,0.08)] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
              <h3 className="text-sm font-semibold text-white">{activeRoom.name}</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
              {messages.map((msg, i) => (
                <div key={msg.id || i} className={`flex ${msg.sender_id === user.id || msg.sender === user.full_name ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-2xl ${
                    msg.sender_id === user.id || msg.sender === user.full_name
                      ? 'chat-bubble-sent'
                      : 'chat-bubble-received'
                  } max-w-[70%]`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-[#FFD700]">{msg.sender || msg.sender_name}</span>
                      <span className="text-[10px] text-[rgba(200,200,200,0.4)]">{msg.role}</span>
                    </div>
                    <p className="text-sm text-[rgba(240,253,244,0.8)]">{msg.message}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            <div className="p-3.5 border-t border-[rgba(255,215,0,0.08)]">
              <div className="flex gap-2">
                <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  className="input-field flex-1" placeholder="Type a message..." />
                <button onClick={sendMessage} className="btn-primary px-4 h-10">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-[rgba(200,200,200,0.3)]">
            <div className="text-center">
              <MessageSquare className="w-14 h-14 mx-auto mb-3 opacity-20" />
              <p className="text-sm">Select a room to start chatting</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
