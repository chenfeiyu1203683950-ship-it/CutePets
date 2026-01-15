import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const PetCard = React.memo(({ id, name, type, tags, image, liked, onToggleLike }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="glass-card rounded-3xl overflow-hidden p-3 relative group will-change-transform"
    >
      <div className="relative h-64 rounded-2xl overflow-hidden bg-background-alt transform-gpu">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-light/30 to-secondary-light/30 transition-transform group-hover:scale-110 duration-700" />
        <Link to={`/pet/${id || 1}`}>
          {image ? (
            <img
              src={image}
              alt={name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover relative z-10 transition-transform group-hover:scale-105 duration-500 will-change-transform"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl">
              🐱
            </div>
          )}
        </Link>

        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleLike && onToggleLike(id);
          }}
          className="absolute top-3 right-3 z-20 w-10 h-10 bg-white/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors border-none cursor-pointer"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              liked ? "fill-red-500 text-red-500" : "text-gray-600"
            }`}
          />
        </motion.button>
      </div>

      <div className="pt-4 px-2 pb-2">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-xl text-text-main">{name}</h3>
          <span className="text-secondary-dark font-bold text-sm bg-secondary-light/50 px-2 py-1 rounded-lg">
            98% 匹配
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs font-semibold text-text-light bg-background-alt px-3 py-1 rounded-full border border-gray-100"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
});

export default PetCard;
