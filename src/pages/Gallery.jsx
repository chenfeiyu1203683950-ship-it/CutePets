import React, { useState, useEffect } from "react";
import { message } from "antd";
import { Search } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PetCard from "../components/PetCard";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../supabase";
import { useAuth } from "../context/AuthContext";

const categories = ["全部", "猫咪", "狗狗", "小宠", "异宠"];

const Gallery = () => {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState("全部");
  const [searchQuery, setSearchQuery] = useState("");
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPetsAndLikes = async () => {
      setLoading(true);

      // 1. 获取宠物数据
      const { data: petsData, error: petsError } = await supabase
        .from("pets")
        .select("*")
        .order("id");

      if (petsError) {
        console.error("Error fetching pets:", petsError);
        setLoading(false);
        return;
      }

      // 2. 获取用户收藏列表（如果已登录）
      let userLikes = [];
      if (user) {
        const { data: likesData } = await supabase
          .from("likes")
          .select("pet_id")
          .eq("user_id", user.id);

        if (likesData) {
          userLikes = likesData.map((like) => like.pet_id);
        }
      }

      // 3. 合并数据
      const formattedData = petsData.map((pet) => ({
        ...pet,
        image: pet.image_url,
        isLiked: userLikes.includes(pet.id), // 添加 isLiked 标记
      }));

      setPets(formattedData);
      setLoading(false);
    };

    fetchPetsAndLikes();
  }, [user]); // 当用户登录/登出时重新获取

  const handleToggleLike = async (petId) => {
    if (!user) {
      message.warning("请先登录后再进行收藏哦 🐱");
      return;
    }

    const petIndex = pets.findIndex((p) => p.id === petId);
    if (petIndex === -1) return;

    const currentIsLiked = pets[petIndex].isLiked;
    // 乐观更新 UI
    const newPets = [...pets];
    newPets[petIndex] = { ...newPets[petIndex], isLiked: !currentIsLiked };
    setPets(newPets);

    try {
      if (currentIsLiked) {
        // 取消收藏
        const { error } = await supabase
          .from("likes")
          .delete()
          .eq("user_id", user.id)
          .eq("pet_id", petId);
        if (error) throw error;
        message.success("已取消收藏");
      } else {
        // 添加收藏
        const { error } = await supabase
          .from("likes")
          .insert([{ user_id: user.id, pet_id: petId }]);
        if (error) throw error;
        message.success("收藏成功 ❤️");
      }
    } catch (error) {
      console.error(error);
      message.error("操作失败，请重试");
      // 回滚状态
      setPets(pets);
    }
  };

  const filteredPets = pets.filter((pet) => {
    const matchesCategory =
      activeCategory === "全部" ||
      pet.type === activeCategory ||
      (activeCategory === "小宠" && pet.type === "Rabbit");

    const matchesSearch =
      pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (pet.tags && pet.tags.some((tag) => tag.includes(searchQuery)));

    return matchesCategory && matchesSearch;
  });
  // Wait, DB seed data used Chinese types: '猫咪', '狗狗', '小宠', '异宠'.
  // Categories match DB types exactly except maybe minor diffs.
  // Re-checking seed data in Step 48:
  // Types inserted: '猫咪', '狗狗', '小宠', '异宠'.
  // Categories: ["全部", "猫咪", "狗狗", "小宠", "异宠"]
  // So filtering by pet.type === activeCategory is correct.

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-32">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-text-main mb-4">
            探索 <span className="text-secondary-dark">萌宠乐园</span>
          </h1>
          <p className="text-lg text-text-light max-w-2xl mx-auto">
            这里汇聚了所有等待被爱的小天使。滑动指尖，寻找那个让你心动的它。
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-12 relative animate-fade-in-up">
          <input
            type="text"
            placeholder="搜索名字、品种或标签..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-6 py-4 rounded-full border-none shadow-lg outline-none focus:ring-4 focus:ring-primary/20 transition-all text-text-main"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-bold transition-all ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-lg scale-105"
                  : "bg-white text-text-light hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 宠物列表 - 性能优化：简化动画，移除复杂的布局计算 */}
        {(loading && <div className="text-center py-20 text-text-light">正在加载，请稍后...</div>) || (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPets.map((pet, index) => (
              <motion.div
                key={pet.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <PetCard
                  {...pet}
                  liked={pet.isLiked}
                  onToggleLike={handleToggleLike}
                />
              </motion.div>
            ))}
          </div>
        )}

        {filteredPets.length === 0 && (
          <div className="text-center py-20 text-text-light">
            暂无此类萌宠，去看看别的吧～
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Gallery;
