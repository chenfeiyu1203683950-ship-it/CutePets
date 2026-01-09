import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PetCard from "../components/PetCard";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../supabase";

const categories = ["全部", "猫咪", "狗狗", "小宠", "异宠"];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("全部");
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPets = async () => {
      setLoading(true);
      let query = supabase.from('pets').select('*').order('id');
      
      const { data, error } = await query;
      
      if (error) {
        console.error('Error fetching pets:', error);
      } else {
         // Map image_url to image prop expected by PetCard
         const formattedData = data.map(pet => ({
             ...pet,
             image: pet.image_url // PetCard expects 'image'
         }));
        setPets(formattedData);
      }
      setLoading(false);
    };

    fetchPets();
  }, []);

  const filteredPets =
    activeCategory === "全部"
      ? pets
      : pets.filter((pet) => pet.type === activeCategory || (activeCategory === "小宠" && pet.type === "Rabbit")); // Handle simple type mapping if needed. But in DB I used Chinese types '小宠', '猫咪'.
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

        {/* Gallery Grid - 使用更轻量的动画配置 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPets.map((pet, index) => (
              <motion.div
                key={pet.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ 
                  type: "tween",
                  duration: 0.2,
                  delay: index * 0.05 
                }}
              >
                <PetCard {...pet} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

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
