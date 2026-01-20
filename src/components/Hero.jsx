'use client'
import { motion } from "framer-motion";

import Image from "next/image";
// import heroImg from "../assets/hero_profile.jpg"
import gokul from "../assets/profile.jpg";
const Hero = () => {
  return (
    <section
      id='home'
      className={`relative w-full h-screen mx-auto overflow-hidden`}>
      <div
        className={`absolute inset-0 top-[150px] right-40 z-10 animation  max-w-7xl mx-auto sm:px-16 px-6 flex flex-row items-start gap-5`}
      >
        <div className='flex flex-col justify-center items-center mt-5'>
          <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
          <div className='w-1 sm:h-80 h-40 violet-gradient' />
        </div>

        <div className="flex flex-col lg:flex-row items-center w-full mt-10 lg:mt-0">
          <div data-scroll data-scroll-speed='0.4' className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h1 className={`font-black lg:text-[90px] sm:text-[60px] xs:text-[50px] text-[40px] lg:leading-[98px] text-white`}>
              Hi, I'm <span className='text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-[60px] lg:text-[110px]'>Gokulraj V</span>
            </h1>
            <p className="text-secondary font-medium lg:text-[30px] sm:text-[26px] xs:text-[20px] text-[16px] lg:leading-[40px] mt-2 text-white">
              Full-Stack Developer
            </p>
          </div>
          <div className="lg:ml-24 mt-10 lg:mt-0">
            <Image
              src={gokul}
              alt='Gokulraj V'
              className='w-48 h-48 lg:w-80 lg:h-80 rounded-full border-4 border-[#915EFF] object-cover'
            />
          </div>
        </div>
      </div>




      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center z-30 cursor-pointer'>
        <a href='#about'>
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2 cursor-pointer'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-secondary mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
