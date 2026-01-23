'use client'
import React from "react";

import { SectionWrapper } from "./hoc";
import { technologies } from "../constants/constants";
import { motion } from "framer-motion";
import { textVariant } from "../utils/motion";
import Image from "next/image";
import color_sharp from "../assets/color_sharp.png";
import Skills from "./Skills";

const Tech = () => {
  const [radius, setRadius] = React.useState(250);

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 480) setRadius(160);
      else if (window.innerWidth < 768) setRadius(180);
      else setRadius(280);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className='relative'>
        <motion.div variants={textVariant()}>
          <p className={'sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider'}>Tech</p>
          <h2 className={'text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]'}>Skills.</h2>
        </motion.div>
        <Image src={color_sharp} alt="color-sharp" className="absolute z-[-1] h-80 -left-60 w-screen -top-20" />
      </div>

      <div className='relative flex items-center justify-center w-full h-[600px] mt-10 overflow-hidden'>
        {/* Galaxy Background (Video) */}
        <div className="absolute inset-0 z-0 opacity-40">
          <video
            className="w-full h-full object-cover"
            preload="auto"
            playsInline
            loop
            muted
            autoPlay
            src={`${process.env.NEXT_PUBLIC_BASE_PATH}/cards-video.webm`}
          ></video>
        </div>

        {/* Orbiting Icons */}
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          {technologies.map((technology, index) => {
            const angle = (index / technologies.length) * 2 * Math.PI;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * (radius * 0.8); // Less compressed ellipse

            return (
              <motion.div
                key={technology.name}
                className='absolute'
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: [x - 10, x + 10, x - 10], // Floating horizontal
                  y: [y - 10, y + 10, y - 10], // Floating vertical
                }}
                transition={{
                  scale: { duration: 0.5, delay: index * 0.1 },
                  opacity: { duration: 0.5, delay: index * 0.1 },
                  x: { duration: 4 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" },
                  y: { duration: 3 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <div className='w-12 h-12 sm:w-20 sm:h-20 md:w-28 md:h-28 flex items-center justify-center'>
                  <Skills name={technology.name} icon={technology.icon} index={index} />
                </div>
              </motion.div>
            );
          })}

          {/* Central Glow/Core */}
          <div className="absolute w-32 h-32 bg-blue-500 rounded-full blur-[80px] opacity-30 z-[-1]" />
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "");
