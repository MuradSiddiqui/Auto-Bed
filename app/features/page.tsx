"use client";

import { motion } from "framer-motion";
import { Bed, Thermometer, Sparkles, Clock, Moon, Zap, Smartphone, Wifi } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import ImageSection from "@/components/ImageSection";

export default function Features() {
  return (
    <div className="pt-20">
      {/* Hero Section with Background Image */}
      <ImageSection
        image="/images/bedroom-luxury-closeup.jpg"
        alt="Luxury bedroom"
        className="py-20 min-h-[400px] flex items-center"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Auto Bed <span className="bg-gradient-to-r from-primary-300 to-primary-100 bg-clip-text text-transparent">Features</span>
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Discover how Auto Bed transforms your sleep experience with cutting-edge technology and intelligent design.
            </p>
          </motion.div>
        </div>
      </ImageSection>

      {/* Main Features */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center mb-6">
                <Bed size={40} className="text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Automatic Bed Making
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                Wake up to a perfectly made bed every single morning. Our patented air circulation system 
                automatically fluffs and arranges your comforter with precision. Simply say "Alexa, make my bed" 
                or use the app, and watch as your bed transforms before your eyes.
              </p>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
                  <span>One-touch or voice-activated bed making</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
                  <span>Works with your existing bedding</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
                  <span>Quiet operation - won't disturb your sleep</span>
                </li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="/images/bed needs GIF.gif"
                alt="Automatic bed making animation"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1 relative h-[500px] rounded-2xl overflow-hidden shadow-2xl bg-white dark:bg-gray-800 flex items-center justify-center"
            >
              <Image
                src="/images/dual-zone.jpg"
                alt="Dual zone temperature control system"
                width={800}
                height={600}
                className="object-contain w-full h-full"
                unoptimized
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center mb-6">
                <Thermometer size={40} className="text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Dual Zone Temperature Control
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                No more blanket wars! Each side of the bed has independent temperature control. Heat your side 
                to cozy warmth while your partner stays cool. Our intelligent system uses circulating air to 
                maintain your perfect sleep temperature all night long.
              </p>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
                  <span>5 levels of heating for personalized warmth</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
                  <span>Cooling feature using evaporation technology</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
                  <span>Independent control for each side</span>
                </li>
              </ul>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mb-6">
                <Sparkles size={40} className="text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Alexa Voice Control
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                Control your bed with simple voice commands. Whether you're getting ready for bed or waking up, 
                Alexa makes everything effortless. "Alexa, make my bed now" or "Alexa, set temperature to 72 degrees" 
                - it's that simple.
              </p>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
                  <span>Full Alexa integration</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
                  <span>Mobile app for iOS and Android</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
                  <span>Schedule automatic bed making</span>
                </li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/alexa.jpg"
                alt="Alexa voice control with smartphone app"
                fill
                className="object-cover"
                unoptimized
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              More Amazing Features
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Clock,
                title: "Time Saving",
                description: "Save precious minutes every morning. Your bed makes itself while you focus on what matters.",
              },
              {
                icon: Moon,
                title: "Better Sleep",
                description: "Optimal temperature control leads to deeper, more restful sleep throughout the night.",
              },
              {
                icon: Zap,
                title: "Energy Efficient",
                description: "Smart sensors and efficient design ensure minimal energy consumption.",
              },
              {
                icon: Smartphone,
                title: "Mobile App",
                description: "Control everything from your phone. Set schedules, adjust settings, and monitor your bed remotely.",
              },
              {
                icon: Wifi,
                title: "Wi-Fi Connected",
                description: "Seamless integration with your smart home ecosystem and automatic software updates.",
              },
              {
                icon: Bed,
                title: "Easy Installation",
                description: "Simple setup process. Works with any mattress size and most bedding types.",
              },
              {
                icon: Thermometer,
                title: "Health Benefits",
                description: "Improved sleep quality leads to better health, mood, and daily performance.",
              },
              {
                icon: Sparkles,
                title: "Luxury Design",
                description: "Sleek, modern design that complements any bedroom decor beautifully.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg dark:shadow-xl hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700"
              >
                <div className="w-14 h-14 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4">
                  <feature.icon size={24} className="text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Experience Auto Bed?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Book a demo today and see all these features in action.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-5 bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 rounded-full font-semibold text-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-lg"
            >
              Book a Demo
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

