'use client'
import React from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ShoppingBag, MapPin, Clock } from 'lucide-react'

const featureVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
}

function Features() {
  const router = useRouter()

  const features = [
    {
      icon: <ShoppingBag className="mx-auto h-12 w-12 text-blue-400 mb-6" />,
      title: '100+ Stores',
      desc: 'From fashion to electronics – shop all your favorite brands under one roof.',
      bg: 'bg-gradient-to-r from-black to-purple-700',
      onClick: () => router.push('/brands'), // Navigate to brands page
    },
    {
      icon: <MapPin className="mx-auto h-12 w-12 text-green-400 mb-6" />,
      title: 'Prime Location',
      desc: 'Located in the heart of the city, easily accessible from anywhere.',
      bg: 'bg-gradient-to-r from-black to-teal-600',
      onClick: () =>
        window.open('https://www.google.com/maps/place/Wave+mall+jammu/@32.7092979,74.8905587,781m/data=!3m2!1e3!4b1!4m6!3m5!1s0x391e9b005fdfa7a5:0xf916fd54dbeb6583!8m2!3d32.7092979!4d74.8931336!16s%2Fg%2F11l_5cpzzg?entry=ttu&g_ep=EgoyMDI1MDcyOS4wIKXMDSoASAFQAw%3D%3D'),
    },
    {
      icon: <Clock className="mx-auto h-12 w-12 text-yellow-400 mb-6" />,
      title: 'Open Daily',
      desc: 'Visit us between 10 AM to 10 PM, 7 days a week.',
      bg: 'bg-gradient-to-r from-black to-blue-800',
      onClick: () => {}, // No action
    },
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-black to-gray-900 text-white">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Visit WaveMall?</h2>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg">
          Enjoy a seamless shopping and lifestyle experience with top-notch facilities and services.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {features.map((item, i) => (
          <motion.div
            key={item.title}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={featureVariants}
            onClick={item.onClick}
            className={`${item.bg} border rounded-3xl p-8 shadow-md transition-transform hover:scale-105 cursor-pointer`}
          >
            {item.icon}
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-300">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Features
