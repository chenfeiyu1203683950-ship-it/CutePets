import React, { useState } from 'react'
import { message } from 'antd'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, User, Mail, Lock, Heart } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Register = () => {
    const navigate = useNavigate()
    const { signUp } = useAuth()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const handleRegister = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const { error } = await signUp(email, password, { full_name: name })
            if (error) throw error
            message.success('注册成功！快去登录吧 🎉')
            navigate('/')
        } catch (error) {
            message.error(error.message || '注册失败，请稍后重试')
        } finally {
            setLoading(false)
        }
    }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
       {/* Background Elements */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] animate-pulse delay-700"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white/70 backdrop-blur-xl border border-white/50 shadow-2xl rounded-[2.5rem] w-full max-w-5xl overflow-hidden flex flex-col md:flex-row-reverse relative z-10"
      >
        {/* Right Side - Image */}
        <div className="w-full md:w-1/2 bg-gradient-to-bl from-secondary-light/40 to-primary-light/40 p-10 flex flex-col items-center justify-center relative">
          <Link to="/" className="absolute top-6 right-6 p-2 bg-white/50 rounded-full hover:bg-white transition-colors">
            <ArrowLeft className="w-6 h-6 text-text-main" />
          </Link>
          
          <motion.div
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ delay: 0.2, type: "spring" }}
             className="relative"
          >
             <div className="absolute inset-0 bg-white/40 blur-3xl rounded-full"></div>
             <img 
                src="/pets/register-pets.png" 
                alt="Pet Family" 
                className="w-4/5 max-w-[320px] mx-auto drop-shadow-2xl mb-8 relative z-10 hover:rotate-2 transition-transform duration-500"
            />
          </motion.div>
          
          <div className="text-center relative z-10">
             <h2 className="text-3xl font-extrabold text-text-main mb-2">加入大家庭</h2>
             <p className="text-text-light font-medium">和 20,000+ 铲屎官一起分享快乐 ✨</p>
          </div>
        </div>

        {/* Left Side - Form */}
        <div className="w-full md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
          <div className="mb-8">
            <h1 className="text-4xl font-extrabold text-text-main mb-2">注册</h1>
            <p className="text-text-light">创建一个新账户</p>
          </div>

          <form className="space-y-5" onSubmit={handleRegister}>
            <div className="space-y-2">
                <label className="text-sm font-bold text-text-main ml-1">昵称</label>
                <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light/50" />
                    <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="给取个好听的名字吧"
                        className="w-full bg-white/50 border border-gray-200 focus:border-secondary focus:ring-4 focus:ring-secondary/10 rounded-xl py-3.5 pl-12 pr-4 outline-none transition-all font-medium text-text-main placeholder:text-text-light/40"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-bold text-text-main ml-1">邮箱</label>
                <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light/50" />
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full bg-white/50 border border-gray-200 focus:border-secondary focus:ring-4 focus:ring-secondary/10 rounded-xl py-3.5 pl-12 pr-4 outline-none transition-all font-medium text-text-main placeholder:text-text-light/40"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-bold text-text-main ml-1">密码</label>
                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light/50" />
                    <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-white/50 border border-gray-200 focus:border-secondary focus:ring-4 focus:ring-secondary/10 rounded-xl py-3.5 pl-12 pr-4 outline-none transition-all font-medium text-text-main placeholder:text-text-light/40"
                    />
                </div>
            </div>

            <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                className="w-full bg-secondary text-secondary-dark font-bold text-lg py-4 rounded-xl shadow-lg shadow-secondary/30 hover:shadow-secondary/50 hover:bg-secondary-dark hover:text-white transition-all mt-4 disabled:opacity-50"
            >
                {loading ? '注册中...' : '立即注册'}
            </motion.button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-text-light">
                已有账号? <Link to="/login" className="font-bold text-secondary-dark hover:text-secondary hover:underline underline-offset-4">去登录</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Register
