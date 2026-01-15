import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, Search, Menu } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Header = () => {
    const { user, signOut } = useAuth()
    return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="glass rounded-2xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="font-bold text-xl text-text-main tracking-tight">CutePets</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { name: '首页', path: '/' },
              { name: '领养', path: '/gallery' },
              { name: '社区', path: '/community' },
              { name: '关于我们', path: '/about' }
            ].map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className="text-text-light font-medium hover:text-primary transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 text-text-light hover:text-primary transition-colors"
            >
              <Search className="w-5 h-5" />
            </motion.button>
            
            {user ? (
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-primary font-bold">
                    {(user.user_metadata?.full_name || user.email || '?')[0].toUpperCase()}
                 </div>
                 <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={signOut}
                  className="bg-gray-100 hover:bg-gray-200 text-text-main px-4 py-2 rounded-xl font-bold transition-all text-sm"
                >
                  退出
                </motion.button>
              </div>
            ) : (
              <Link to="/login">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-xl font-bold shadow-md hover:shadow-lg transition-all"
                >
                  登录
                </motion.button>
              </Link>
            )}
            
             <button className="md:hidden p-2 text-text-main">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default Header
