import React, { useState } from 'react'
import { message } from 'antd'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, Lock } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const navigate = useNavigate()
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { error } = await signIn(email, password)
      if (error) throw error
      message.success('欢迎回家！登录成功 🐱')
      navigate('/')
    } catch (error) {
      console.log(error);
      message.error(error.message || '登录失败，请检查邮箱和密码')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[100px] animate-pulse delay-700"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white/70 backdrop-blur-xl border border-white/50 shadow-2xl rounded-[2.5rem] w-full max-w-5xl overflow-hidden flex flex-col md:flex-row relative z-10"
      >
        {/* Left Side - Image & Greeting */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-primary-light/40 to-secondary-light/40 p-10 flex flex-col items-center justify-center relative">
          <Link to="/" className="absolute top-6 left-6 p-2 bg-white/50 rounded-full hover:bg-white transition-colors">
            <ArrowLeft className="w-6 h-6 text-text-main" />
          </Link>
          
          <motion.img 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            src="/pets/login-pet.png" 
            alt="Welcome Pet" 
            className="w-4/5 max-w-[300px] drop-shadow-2xl mb-6 hover:scale-105 transition-transform duration-500"
          />
          
          <div className="text-center">
             <h2 className="text-3xl font-extrabold text-text-main mb-2">欢迎回家!</h2>
             <p className="text-text-light font-medium">萌宠世界一直在等你 ❤️</p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
          <div className="mb-8">
            <h1 className="text-4xl font-extrabold text-text-main mb-2">登录</h1>
            <p className="text-text-light">填写您的信息以开始</p>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-2">
                <label className="text-sm font-bold text-text-main ml-1">邮箱</label>
                <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light/50" />
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="zhangsan@example.com"
                        className="w-full bg-white/50 border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl py-3.5 pl-12 pr-4 outline-none transition-all font-medium text-text-main placeholder:text-text-light/40"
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
                        className="w-full bg-white/50 border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl py-3.5 pl-12 pr-4 outline-none transition-all font-medium text-text-main placeholder:text-text-light/40"
                    />
                </div>
            </div>

            <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer text-text-light hover:text-text-main select-none">
                    <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary/50" />
                    <span>记住我</span>
                </label>
                <a href="#" className="font-bold text-primary hover:text-primary-dark hover:underline underline-offset-4">忘记密码?</a>
            </div>

            <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                className="w-full bg-primary text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:bg-primary-dark transition-all disabled:opacity-50"
            >
                {loading ? '登录中...' : '立即登录'}
            </motion.button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-text-light">
                还没有账号? <Link to="/register" className="font-bold text-primary hover:text-primary-dark hover:underline underline-offset-4">立即注册</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Login
