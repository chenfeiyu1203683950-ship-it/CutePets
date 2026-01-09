import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
    const navigate = useNavigate()
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center relative z-10">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-white/60 text-primary-dark font-bold mb-6"
          >
            ✨ 治愈系萌宠世界
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-text-main leading-tight mb-6">
            找到属于你的<br/>
            <span className="text-primary relative">
              灵魂伴侣
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
          </h1>
          
          <p className="text-xl text-text-light mb-8 max-w-lg leading-relaxed">
            在这个快节奏的世界里，我们需要一个温暖的角落。<br/>
            每一个小可爱都在等待那个懂它的人。
          </p>
          
          <div className="flex gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/30 hover:shadow-primary/50 transition-all"
              onClick={() => navigate('/gallery')}
            >
              开始领养
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-text-main border-2 border-primary/20 rounded-2xl font-bold text-lg hover:bg-primary/5 transition-all"
            >
              了解更多
            </motion.button>
          </div>
          
          <div className="mt-12 flex gap-8">
            <div>
              <p className="text-3xl font-bold text-text-main">2k+</p>
              <p className="text-sm text-text-light">已领养</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-text-main">500+</p>
              <p className="text-sm text-text-light">待领养</p>
            </div>
            <div>
               <p className="text-3xl font-bold text-text-main">99%</p>
               <p className="text-sm text-text-light">好评率</p>
            </div>
          </div>
        </motion.div>
        
        {/* Right Image (Floating) */}
        <motion.div 
          className="relative"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 bg-secondary/20 rounded-full blur-[100px] transform scale-90 z-0"></div>
          <motion.img 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1 }}
            src="/pets/hero-pet.png" 
            alt="Cute Pet" 
            className="relative z-10 w-full max-w-lg mx-auto drop-shadow-2xl"
          />
          
          {/* Floating Elements */}
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            className="absolute top-10 right-10 z-20 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50"
          >
            <span className="text-2xl">❤️</span>
          </motion.div>
          
           <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 2 }}
            className="absolute bottom-20 left-0 z-20 bg-white/80 backdrop-blur-md px-6 py-3 rounded-xl shadow-lg border border-white/50 flex items-center gap-3"
          >
             <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="font-bold text-text-main">正在睡觉...</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
