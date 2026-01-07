"use client";

import { motion } from "framer-motion";
import { Target, Users, Award, Heart } from "lucide-react";
import Link from "next/link";
import ImageSection from "@/components/ImageSection";

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section with Background Image */}
      <ImageSection
        image="/images/bedroom-bright-striped.jpg"
        alt="Bright bedroom"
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
              About <span className="bg-gradient-to-r from-primary-300 to-primary-100 bg-clip-text text-transparent">Auto Bed</span>
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              We're revolutionizing the way people sleep, one bed at a time.
            </p>
          </motion.div>
        </div>
      </ImageSection>

      {/* Story Section */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                Auto Bed was born from a simple idea: what if your bed could take care of itself? 
                Founded in Karachi, Pakistan, we set out to create a solution that combines cutting-edge 
                technology with everyday convenience.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                After years of research and development, we've created a smart bed system that not only 
                makes itself automatically but also provides personalized temperature control for the perfect 
                night's sleep. Our mission is to give you more time for what matters most while ensuring 
                you wake up refreshed and ready to take on the day.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Today, Auto Bed is transforming bedrooms across the globe, bringing luxury, convenience, 
                and better sleep to families everywhere.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl bg-primary-600 flex items-center justify-center"
            >
              <div className="text-white text-center p-8">
                <h3 className="text-3xl font-bold mb-4">Innovation Meets Comfort</h3>
                <p className="text-xl opacity-90">
                  Where technology enhances your daily life
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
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
              Our Mission & Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: "Our Mission",
                description: "To revolutionize sleep by combining smart technology with luxury comfort, making every morning easier and every night more restful.",
              },
              {
                icon: Heart,
                title: "Customer First",
                description: "Your comfort and satisfaction drive everything we do. We're committed to creating products that truly improve your life.",
              },
              {
                icon: Award,
                title: "Innovation",
                description: "We continuously push the boundaries of what's possible, bringing you the latest in smart home technology.",
              },
              {
                icon: Users,
                title: "Community",
                description: "Building a community of people who value their time, comfort, and quality of life. Join us in transforming sleep.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg dark:shadow-xl hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700"
              >
                <div className="w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-6">
                  <value.icon size={32} className="text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {value.description}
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
              Join the Auto Bed Family
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Experience the future of sleep and discover what thousands of satisfied customers already know.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-5 bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 rounded-full font-semibold text-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-lg"
            >
              Get Started Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

