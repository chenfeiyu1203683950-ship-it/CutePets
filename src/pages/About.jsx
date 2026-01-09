import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'
import { teamMembers } from '../data/mockData'

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-32">
        <div className="flex flex-col md:flex-row items-center gap-12">
            
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2"
            >
                <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 rounded-[3rem] rotate-3 transform scale-105 z-0"></div>
                    <img 
                        src="/pets/about-scene.png" 
                        alt="Cozy Pet Cafe" 
                        className="relative z-10 w-full rounded-[3rem] shadow-xl"
                    />
                </div>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2"
            >
                <h1 className="text-4xl md:text-5xl font-extrabold text-text-main mb-6">
                    关于 <span className="text-primary">萌宠世界</span>
                </h1>
                
                <p className="text-lg text-text-light mb-6 leading-relaxed">
                    萌宠世界成立于 2024 年，我们的初衷很简单：<b>为每一个孤独的灵魂找到最温暖的陪伴。</b>
                </p>
                
                <p className="text-lg text-text-light mb-6 leading-relaxed">
                    在这里，我们相信每一个小动物都有治愈人心的力量。无论你是在寻找一位新家庭成员，还是只是想在忙碌的一天后云吸猫/狗，这里都是你的精神避风港。
                </p>
                
                <div className="grid grid-cols-2 gap-6 mt-8">
                    <div className="p-4 bg-secondary-light/30 rounded-2xl">
                        <h3 className="text-xl font-bold text-secondary-dark mb-2">我们的使命</h3>
                        <p className="text-text-light text-sm">连接爱与生命，打造最温馨的宠物社区。</p>
                    </div>
                    <div className="p-4 bg-primary-light/30 rounded-2xl">
                        <h3 className="text-xl font-bold text-primary-dark mb-2">我们的愿景</h3>
                        <p className="text-text-light text-sm">让每一个小动物都能拥有一个温暖的家。</p>
                    </div>
                </div>
            </motion.div>
        </div>

        {/* Team Section */}
        <div className="mt-32">
            <h2 className="text-3xl font-extrabold text-center text-text-main mb-16">遇见幕后推手</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {teamMembers.map((member, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.2 }}
                        className="glass p-8 rounded-[2rem] text-center hover:scale-105 transition-transform duration-300"
                    >
                        <div className={`w-24 h-24 ${member.avatar} rounded-full mx-auto mb-6 flex items-center justify-center text-4xl shadow-inner`}>
                            {['👩🏻‍🦰', '🧑🏻‍💻', '👩🏻‍🎨'][i]}
                        </div>
                        <h3 className="text-xl font-bold text-text-main mb-2">{member.name}</h3>
                        <p className="text-primary font-bold text-sm mb-4">{member.role}</p>
                        <p className="text-text-light text-sm">{member.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default About
