# 🐾 萌宠世界 | Cute Pet World

> 一个温暖、治愈、富有互动感的萌宠主题网站。
> 在这里，为每一个孤独的灵魂找到最温暖的陪伴。

## ✨ 项目简介

**萌宠世界** 是一个专为年轻人和宠物爱好者打造的现代化网站。我们致力于通过新颖的视觉设计和细腻的交互体验，传达“治愈”与“陪伴”的情绪价值。网站包含 3D 萌宠展示、互动式图库以及温馨的品牌故事。

## 🚀 功能特性

### 🎨 治愈系视觉设计
*   **暖心配色**：采用柔和珊瑚粉 (`Primary`)、治愈薄荷绿 (`Secondary`) 和温暖奶油白 (`Background`)，营造舒适氛围。
*   **现代风格**：大面积使用 **Glassmorphism (玻璃拟态)** 和圆角设计，轻盈且富有质感。
*   **精致排版**：选用圆润亲和的字体，提升阅读体验。

### 🧩 核心页面
1.  **首页 (Home)**
    *   **沉浸式 Hero 区域**：包含“会呼吸”的 3D 萌宠形象，配合悬浮微动效，仿佛进入一个真实的小世界。
    *   **数据展示**：直观展示领养数据与用户好评。
    *   **今日推荐**：精选萌宠卡片展示。
2.  **图库/乐园 (Gallery)**
    *   **分类筛选**：支持按猫咪、狗狗、小宠、异宠等类别筛选。
    *   **瀑布流布局**：优雅展示每一只等待领养的小动物。
    *   **交互卡片**：悬停时卡片上浮，点击爱心收藏。
3.  **关于我们 (About)**
    *   **品牌故事**：通过温馨插画讲述“连接爱与生命”的使命。
    *   **愿景展示**：清晰传达平台价值观。

### ⚡ 技术栈
*   **核心框架**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **样式方案**: [Tailwind CSS](https://tailwindcss.com/)
*   **动画交互**: [Framer Motion](https://www.framer.com/motion/)
*   **图标库**: [Lucide React](https://lucide.dev/)
*   **路由管理**: [React Router](https://reactrouter.com/)

---

## 🛠️ 快速开始

### 环境要求
*   Node.js >= 16.0.0

### 安装步骤

1.  **克隆项目**
    ```bash
    git clone <your-repo-url>
    cd CutePets
    ```

2.  **安装依赖**
    ```bash
    npm install
    ```

3.  **启动开发服务器**
    ```bash
    npm run dev
    ```
    访问 http://localhost:5174 (或控制台提示的端口) 即可预览。

4.  **构建生产版本**
    ```bash
    npm run build
    ```

---

## 📂 项目结构

```
CutePets/
├── src/
│   ├── assets/          # 静态资源 (图片、图标)
│   ├── components/      # 公共组件 (Header, Footer, PetCard, Hero...)
│   ├── pages/           # 页面组件 (Home, About, Gallery)
│   ├── App.jsx          # 根组件 & 路由配置
│   ├── main.jsx         # 入口文件
│   └── index.css        # 全局样式 & Tailwind 配置
├── .agent/              # AI 辅助工作流配置
├── public/              # 公共静态文件
├── tailwind.config.js   # Tailwind 主题配色配置
└── vite.config.js       # Vite 项目配置 (含别名、端口配置)
```

## 🤝 贡献指南
欢迎提交 Issue 或 Pull Request！让我们一起把这个世界变得更可爱。

## 📄 许可证
MIT License
