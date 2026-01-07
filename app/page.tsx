"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bed, Thermometer, Sparkles, Clock, Moon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import HeroSlider from "@/components/HeroSlider";
import ImageSection from "@/components/ImageSection";

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section with Slider */}
      <section className="relative min-h-screen">
        <HeroSlider />
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20">
          <Link href="/contact">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(14, 165, 233, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary-600 dark:bg-primary-500 text-white rounded-full font-semibold text-lg flex items-center gap-2 hover:bg-primary-700 dark:hover:bg-primary-600 transition-all duration-300 shadow-lg relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-2">
                Book a Demo
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                >
                  <ArrowRight size={20} />
                </motion.span>
              </span>
              <motion.span
                className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
                initial={false}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </Link>
        </div>
      </section>

      {/* Discover Section with Split Layout */}
      <section className="py-24 bg-white dark:bg-gray-900 overflow-hidden border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 items-stretch min-h-[500px] w-full">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 bg-gray-50 dark:bg-gray-800 flex items-center p-8 lg:p-12 xl:p-16"
          >
            <div className="w-full">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
              >
                Discover Auto Bed
              </motion.h2>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-2xl text-primary-600 dark:text-primary-400 font-semibold mb-6"
              >
                Innovative Sleep Solutions
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl"
              >
                Auto Bed is a smart, Alexa controlled bed that automatically makes itself and adjusts temperature for personalized comfort. Designed for modern living, it brings together technology, luxury, and ease so every day starts better.
              </motion.p>
            </div>
          </motion.div>

          {/* Right Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 relative h-[400px] lg:h-auto overflow-hidden"
          >
            <Image
              src="/images/Discover-bed.jpg"
              alt="Modern bedroom with Auto Bed"
              fill
              className="object-cover"
              unoptimized
            />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              More Time. Less Effort. Better Sleep.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Bed,
                title: "Auto Bed Making",
                description: "Wake up to a perfectly made bed every morning. Our patented system automatically fluffs and arranges your comforter with the touch of a button or voice command.",
                color: "from-blue-500 to-blue-600",
              },
              {
                icon: Thermometer,
                title: "Temperature Control",
                description: "Personalized comfort for every sleeper. Dual zone temperature control lets you set your perfect sleep temperature independently on each side of the bed.",
                color: "from-orange-500 to-red-500",
              },
              {
                icon: Sparkles,
                title: "Alexa Integration",
                description: "Control your bed with simple voice commands. 'Alexa, make my bed' or 'Alexa, set temperature to 72 degrees' - it's that easy.",
                color: "from-purple-500 to-pink-500",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg dark:shadow-xl hover:shadow-2xl dark:hover:shadow-2xl transition-all duration-300 group cursor-pointer border border-gray-100 dark:border-gray-700"
              >
                <motion.div
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon size={32} className="text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Simple, seamless, and smart. Experience the future of sleep in three easy steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "1",
                title: "Easy Setup",
                description: "Install the sleek control unit under your bed. Connect to your Wi-Fi and pair with Alexa in minutes.",
              },
              {
                step: "2",
                title: "Smart Layer",
                description: "Our patented smart layer integrates seamlessly with your existing bedding. No wires, no water, just comfort.",
              },
              {
                step: "3",
                title: "Enjoy",
                description: "Wake up to a perfectly made bed and sleep at your ideal temperature. Control everything with your voice or app.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                className="text-center group"
              >
                <motion.div
                  className="w-20 h-20 rounded-full bg-primary-600 dark:bg-primary-500 text-white flex items-center justify-center text-3xl font-bold mx-auto mb-6 group-hover:bg-primary-700 dark:group-hover:bg-primary-600 transition-colors duration-300"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  {item.step}
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Experience the Future of Sleep
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Book a demo today and see how Auto Bed can transform your mornings and nights.
            </p>
            <Link href="/contact">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(14, 165, 233, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-primary-600 dark:bg-primary-500 text-white rounded-full font-semibold text-xl hover:bg-primary-700 dark:hover:bg-primary-600 transition-all duration-300 shadow-lg relative overflow-hidden group"
              >
                <span className="relative z-10">Book a Demo Today</span>
                <motion.span
                  className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
                  initial={false}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

