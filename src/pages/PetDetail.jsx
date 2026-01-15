import React, { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { supabase } from "../supabase";
import { useAuth } from "../context/AuthContext";
import { message } from "antd";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Activity,
  Heart,
  Info,
  DollarSign,
} from "lucide-react";

const PetDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const fetchPetAndLike = async () => {
      setLoading(true);
      // 1. Fetch Pet
      const { data: petData, error: petError } = await supabase
        .from('pets')
        .select('*')
        .eq('id', id)
        .single();

      if (petError) {
        console.error("Error fetching pet", petError);
        setPet(null);
      } else {
        setPet({
            ...petData,
            image: petData.image_url
        });
        
        // 2. Fetch Like Status if user exists
        if (user) {
            const { data: likeData } = await supabase
                .from('likes')
                .select('*')
                .eq('user_id', user.id)
                .eq('pet_id', id)
                .single();
            
            if (likeData) setIsLiked(true);
        }
      }
      setLoading(false);
    };

    fetchPetAndLike();
  }, [id, user]);

  const handleToggleLike = async () => {
      if (!user) {
          message.warning("请先登录");
          return;
      }

      const prevIsLiked = isLiked;
      setIsLiked(!prevIsLiked); // Optimistic

      try {
          if (prevIsLiked) {
              const { error } = await supabase
                  .from('likes')
                  .delete()
                  .eq('user_id', user.id)
                  .eq('pet_id', id);
              if (error) throw error;
              message.success("已取消收藏");
          } else {
               const { error } = await supabase
                  .from('likes')
                  .insert([{ user_id: user.id, pet_id: id }]);
              if (error) throw error;
              message.success("收藏成功 ❤️");
          }
      } catch (error) {
          console.error(error);
          setIsLiked(prevIsLiked);
          message.error("操作失败");
      }
  };

  if (loading) {
      return (
          <div className="min-h-screen bg-background flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
      )
  }

  if (!pet) {
    return <Navigate to="/gallery" replace />;
  }

  return (
    <div className="min-h-screen bg-background relative">
      <Header />

      <div className="h-[50vh] bg-gradient-to-b from-primary-light/40 to-background flex items-center justify-center relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-white/20 rounded-full blur-3xl animate-pulse"></div>

        <img
          src={pet.image}
          className="absolute w-full h-full object-cover opacity-10 blur-xl"
          alt="bg"
        />
      </div>

      <div className="container mx-auto px-4 -mt-32 relative z-10 pb-20">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white/80 backdrop-blur-xl border border-white rounded-[3rem] shadow-2xl overflow-hidden p-8 md:p-12"
        >
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-text-light hover:text-primary mb-8 font-bold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> 返回列表
          </Link>

          <div className="flex flex-col lg:flex-row gap-16">
            {/* Left: Image Card */}
            <div className="w-full lg:w-1/3 flex flex-col gap-6">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="aspect-square bg-secondary-light/20 rounded-[2.5rem] relative overflow-hidden group shadow-inner"
              >
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="w-full h-full object-cover p-8 drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
                />
                <button 
                  onClick={handleToggleLike}
                  className="absolute top-4 right-4 p-3 bg-white/80 backdrop-blur rounded-full shadow-lg hover:bg-pink-50 transition-colors border-none cursor-pointer"
                >
                  <Heart
                    className={`w-6 h-6 ${
                      isLiked
                        ? "fill-red-400 text-red-400"
                        : "text-text-light"
                    } transition-all`}
                  />
                </button>
              </motion.div>

              {/* Quick Stats Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-orange-50 p-4 rounded-2xl text-center">
                  <p className="text-orange-400 text-xs font-bold mb-1">
                    价格/领养费
                  </p>
                  <p className="text-text-main font-bold">{pet.price}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-2xl text-center">
                  <p className="text-blue-400 text-xs font-bold mb-1">性别</p>
                  <p className="text-text-main font-bold">{pet.gender}</p>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-2/3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h1 className="text-5xl font-extrabold text-text-main mb-2">
                    {pet.name}
                  </h1>
                  <p className="text-text-light font-medium flex items-center gap-2">
                    <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                      ID: {pet.id}
                    </span>
                    <span>{pet.breed}</span>
                  </p>
                </div>
                <span className="self-start md:self-center bg-green-100 text-green-600 px-6 py-2 rounded-full font-bold text-sm shadow-sm border border-green-200">
                  正在寻找家 🏠
                </span>
              </div>

              <div className="flex flex-wrap gap-6 text-text-light font-medium mb-8 p-6 bg-white/50 rounded-2xl border border-white">
                <span className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" /> {pet.type}
                </span>
                <div className="w-px h-6 bg-gray-200"></div>
                <span className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" /> {pet.age}
                </span>
                <div className="w-px h-6 bg-gray-200"></div>
                <span className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" /> {pet.location}
                </span>
              </div>

              <div className="flex gap-2 mb-8">
                {pet.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-primary/5 text-primary-dark font-bold rounded-xl text-sm border border-primary/10"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="space-y-8">
                <section>
                  <h3 className="flex items-center gap-2 text-xl font-bold text-text-main mb-4">
                    <Info className="w-5 h-5 text-secondary-dark" /> 关于它
                  </h3>
                  <p className="text-text-light leading-relaxed text-lg pl-4 border-l-4 border-secondary/30">
                    {pet.description}
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-text-main mb-4">
                    救助故事
                  </h3>
                  <p className="text-text-light leading-relaxed text-lg">
                    {pet.story}
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-text-main mb-4">
                    属性面板
                  </h3>
                  <div className="bg-white/50 p-6 rounded-2xl border border-white space-y-4">
                    {pet.stats.map((stat) => (
                      <div key={stat.label}>
                        <div className="flex justify-between text-sm font-bold text-text-light mb-1">
                          <span>{stat.label}</span>
                          <span>{stat.value}%</span>
                        </div>
                        <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden shadow-inner">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${stat.value}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className={`h-full ${stat.color} rounded-full`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

                {/* 底部按钮区 */}
              <div className="flex flex-col sm:flex-row gap-4 mt-12 pt-8 border-t border-gray-100">
                <button 
                  onClick={() => {
                    if (!user) {
                      message.warning("请先登录账户 🐱");
                      return;
                    }
                    message.success("申请已提交！救助站工作人员会尽快联系您 📞");
                  }}
                  className="flex-1 bg-text-main text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-gray-800 transition-all hover:shadow-2xl hover:-translate-y-1"
                >
                  申请领养
                </button>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    message.success("链接已复制，快去发给朋友吧！🔗");
                  }}
                  className="px-8 py-4 border-2 border-gray-200 text-text-main rounded-xl font-bold text-lg hover:border-primary hover:text-primary transition-colors hover:bg-primary/5"
                >
                  分享给朋友
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default PetDetail;
