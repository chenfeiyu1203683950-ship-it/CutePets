import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Hero from '../components/Hero'
import PetCard from '../components/PetCard'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import { supabase } from '../supabase'


const Home = () => {
  const navigate = useNavigate()
  const [featuredPets, setFeaturedPets] = useState([])

  useEffect(() => {
    const fetchFeatured = async () => {
      const { data, error } = await supabase
        .from('pets')
        .select('*')
        .limit(4)
        .order('id')
      
      if (!error && data) {
         const formatted = data.map(p => ({
             ...p,
             image: p.image_url
         }))
         setFeaturedPets(formatted)
      }
    }
    fetchFeatured()
  }, [])


  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      
      {/* Featured Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="flex items-end justify-between mb-12">
            <div>
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-primary font-bold mb-2"
                >
                    <Sparkles className="w-5 h-5" />
                    <span>今日推荐</span>
                </motion.div>
                <h2 className="text-4xl font-extrabold text-text-main">
                    遇见你的<span className="text-secondary-dark">小确幸</span>
                </h2>
            </div>
            
             <motion.button 
                whileHover={{ x: 5 }}
                className="hidden md:flex items-center gap-2 text-text-light hover:text-primary font-bold transition-colors"
            >
                查看更多 <ArrowRight className="w-5 h-5" />
            </motion.button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPets.map((pet, i) => (
                <motion.div
                    key={pet.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                >
                    <PetCard {...pet} />
                </motion.div>
            ))}
        </div>
        
         <motion.button 
            whileHover={{ x: 5 }}
            className="md:hidden w-full mt-8 flex items-center justify-center gap-2 text-text-light hover:text-primary font-bold transition-colors py-4 rounded-xl border border-gray-100 bg-white"
        >
            查看更多 <ArrowRight className="w-5 h-5" />
        </motion.button>
      </section>

       {/* Banner Section */}
       <section className="container mx-auto px-4 mb-20">
           <div className="bg-gradient-to-r from-primary-light to-secondary-light rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-white/30 backdrop-blur-[2px]"></div>
                <div className="relative z-10">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-text-main mb-6">
                        准备好迎接新成员了吗？
                    </h2>
                    <p className="text-lg text-text-main/80 mb-8 max-w-2xl mx-auto">
                        每一个生命都值得被温柔以待。来这里，开启一段温暖的旅程。
                    </p>
                    <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-text-main text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-gray-800 transition-colors"
                        onClick={() => navigate('/register')}
                      >
                        立即注册
                    </motion.button>
                </div>
           </div>
       </section>

      <Footer />
    </div>
  )
}

export default Home
