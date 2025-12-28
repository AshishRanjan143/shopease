'use client';

import React from 'react';
import { motion } from 'framer-motion';

const textVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.3,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

const AboutSection = () => {
  const paragraphs = [
    "Wave Mall is more than just a shopping destination — it's a lifestyle hub designed to elevate your everyday experience. With curated retail outlets, international cuisine, and exclusive entertainment zones, we redefine convenience and class.",
    "Designed with modern architecture and smart navigation, the mall offers a seamless experience. Whether you're here for fashion, tech, or leisure, everything you need is just steps away.",
    "We pride ourselves on being a safe, clean, and vibrant place for everyone — families, professionals, and tourists alike. Come discover why UrbanMall is the heartbeat of the city.",
  ];

  return (
    <section className="w-full min-h-screen bg-gradient-to-b from-black via-black to-violet-900 text-white py-20 px-6">
      <div className="max-w-5xl  mx-auto text-center">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          About Wave Mall
        </motion.h2>
        <div className="space-y-10 text-lg text-gray-300 leading-relaxed">
          {paragraphs.map((text, i) => (
            <motion.p
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={textVariants}
              className="max-w-3xl mx-auto"
            >
              {text}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
