import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-white/50 backdrop-blur-md border-t border-white/40 mt-20 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">CP</div>
                    <span className="font-bold text-xl text-text-main">CutePets</span>
                </div>
                <p className="text-text-light text-sm leading-relaxed">
                    致力于打造最温暖的宠物领养社区，让每一个生命都被温柔以待。
                </p>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-3">
                <h4 className="font-bold text-text-main mb-2">关于</h4>
                <Link to="/about" className="text-text-light hover:text-primary transition-colors text-sm">我们的故事</Link>
                <Link to="/gallery" className="text-text-light hover:text-primary transition-colors text-sm">领养流程</Link>
                <Link to="/about" className="text-text-light hover:text-primary transition-colors text-sm">常见问题 FAQ</Link>
                <Link to="/register" className="text-text-light hover:text-primary transition-colors text-sm">加入我们</Link>
            </div>

            {/* Newsletter */}
            <div>
                <h4 className="font-bold text-text-main mb-4">订阅萌宠周报 💌</h4>
                <div className="flex gap-2">
                    <input 
                        type="email" 
                        placeholder="your@email.com" 
                        className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-primary flex-1"
                    />
                    <button className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-primary-dark transition-colors">
                        订阅
                    </button>
                </div>
            </div>
        </div>

        <div className="border-t border-gray-200/50 pt-8 text-center text-text-light/60 text-sm">
          <p>© 2024 CutePets World. All rights reserved.</p>
          <p className="mt-1">Made with ❤️ for every fluffy friend.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
