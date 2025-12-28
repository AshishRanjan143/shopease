"use client"
import React from 'react'
import { Button } from './Button'
import { motion } from 'framer-motion';
import { useRouter } from "next/router"
import Link from "next/link"


function Hero() {
   //const router = useRouter();

  
  return (
    <section className="w-full py-20 px-6 text-center bg-[url('../images/mall.jpg')] bg-cover bg-center text-white">
    <motion.h1 
      className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg"
      initial={{ opacity: 0, y: -20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8 }}
    >
      Welcome to WaveMall
    </motion.h1>
    <motion.p 
      className="text-lg md:text-2xl mb-6 max-w-xl mx-auto drop-shadow-md"
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      Discover luxury brands, gourmet dining, and entertainment – all in one place.
    </motion.p>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <Link href="/brands">
        <Button  className="bg-white text-black hover:bg-blue-500 px-6 py-3 text-lg rounded-xl shadow-md">
          Explore Now!
        </Button>
      </Link>
    </motion.div>
  </section>

  )
}

export default Hero