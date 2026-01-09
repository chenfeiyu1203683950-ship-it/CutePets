import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react'

const posts = [
    {
        id: 1,
        user: '小美爱吸猫',
        avatar: 'bg-orange-200',
        image: "/pets/community-1.png",
        content: '今天的咖啡店探店，遇到了超可爱的修勾！☕️🐶 这里的氛围真的太治愈了，强烈推荐大家周末来打卡～',
        tags: ['#萌宠', '#探店', '#治愈'],
        likes: 128,
        comments: 32
    },
    {
        id: 2,
        user: '铲屎官阿强',
        avatar: 'bg-blue-200',
        image: "/pets/hero-pet.png", // Reusing hero pet for variety
        content: '刚刚接回家的小团子，它好像很喜欢这个新窝！大家帮忙起个名字吧？在线等挺急的！🤔',
        tags: ['#新成员', '#起名', '#幼崽'],
        likes: 256,
        comments: 89
    },
    {
        id: 3,
        user: '兔兔那么可爱',
        avatar: 'bg-pink-200',
        image: null, // Placeholder logic will handle this
        content: '分享一组我家兔兔的表情包，简直是行走的快乐源泉！🐰😂 每次看到它吃东西的样子都觉得好解压。',
        tags: ['#兔子', '#表情包', '#萌宠日常'],
        likes: 64,
        comments: 12
    }
]

const Community = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-2xl mx-auto">
            {/* Create Post Input */}
            <div className="glass rounded-3xl p-6 mb-12 flex gap-4 items-center">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0 border-2 border-white"></div>
                <input 
                    type="text" 
                    placeholder="分享你和萌宠的故事..." 
                    className="flex-1 bg-background-alt border-none rounded-2xl py-3 px-6 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <button className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold hover:bg-primary-dark transition-colors">
                    发布
                </button>
            </div>
            
            {/* Feed */}
            <div className="space-y-8">
                {posts.map((post, i) => (
                    <motion.div 
                        key={post.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card bg-white/80 rounded-[2rem] overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-6 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 ${post.avatar} rounded-full border border-white flex items-center justify-center font-bold text-gray-500`}>
                                    {post.user[0]}
                                </div>
                                <span className="font-bold text-text-main">{post.user}</span>
                            </div>
                            <button className="text-text-light hover:bg-gray-100 p-2 rounded-full transition-colors">
                                <MoreHorizontal className="w-5 h-5" />
                            </button>
                        </div>
                        
                        {/* Image */}
                        {post.image ? (
                             <div className="w-full h-80 bg-gray-100 overflow-hidden relative group cursor-pointer">
                                <span className="absolute top-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded-lg backdrop-blur-sm z-10">1/3</span>
                                <img src={post.image} alt="Post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                             </div>
                        ) : (
                             <div className="w-full h-64 bg-secondary-light/30 flex items-center justify-center text-4xl">
                                📸
                             </div>
                        )}
                       

                        {/* Content */}
                        <div className="p-6">
                            <p className="text-text-main leading-relaxed mb-4 text-base">
                                {post.content}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {post.tags.map(tag => (
                                    <span key={tag} className="text-primary font-bold text-sm bg-primary/10 px-2 py-1 rounded-lg">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            
                            <div className="flex items-center gap-6 border-t border-gray-100 pt-4">
                                <button className="flex items-center gap-2 group">
                                    <div className="p-2 bg-red-50 rounded-full group-hover:scale-110 transition-transform">
                                        <Heart className="w-5 h-5 text-red-400 fill-red-400" />
                                    </div>
                                    <span className="font-bold text-text-light">{post.likes}</span>
                                </button>
                                <button className="flex items-center gap-2 group">
                                    <div className="p-2 bg-blue-50 rounded-full group-hover:scale-110 transition-transform">
                                        <MessageCircle className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <span className="font-bold text-text-light">{post.comments}</span>
                                </button>
                                <button className="flex items-center gap-2 group ml-auto">
                                    <div className="p-2 bg-gray-50 rounded-full group-hover:scale-110 transition-transform">
                                        <Share2 className="w-5 h-5 text-gray-400" />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
            
            <div className="text-center mt-12 mb-20 text-text-light">
                - 已经到底啦 -
            </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Community
