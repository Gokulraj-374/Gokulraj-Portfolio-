"use client";
import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";


function Skills({ name, icon, index }) {
  const ref = React.useRef(null);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  const onMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x, y });
  }

  const onMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };
  const { x, y } = position;
  return (
    <motion.div
      variants={fadeIn("right", "spring", index * 0.2, 0.75)}
      className="flex items-center justify-center"
    >
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        animate={{ x, y }}
        transition={{
          type: 'spring',
          stiffness: 190,
          damping: 5,
          mass: 0.1,
        }}
        className="relative group"
      >
        <div
          className="cursor-pointer relative z-10 p-2 rounded-full transition-all duration-300 group-hover:bg-white/5"
        >
          {icon && (
            <img
              title={name}
              alt={name}
              width={85}
              height={85}
              src={icon.src || icon}
              className="cursor-pointer object-contain w-16 h-16 md:w-20 md:h-20 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
            />
          )}
        </div>
        {/* Glow behind icon */}
        <div className="absolute inset-0 bg-blue-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 rounded-full" />
      </motion.div>
    </motion.div>
  );
}

export default Skills;
