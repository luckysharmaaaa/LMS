/**
 * Landing Page
 * Home page of the application
 * @component
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MdArrowForward, MdCheckCircle, MdPeople, MdTrendingUp } from 'react-icons/md';
import Button from '@/components/common/Button';

const Landing = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const features = [
    {
      icon: MdCheckCircle,
      title: 'Comprehensive Learning',
      description: 'Access a wide range of courses designed by experts'
    },
    {
      icon: MdPeople,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals and experienced educators'
    },
    {
      icon: MdTrendingUp,
      title: 'Track Progress',
      description: 'Monitor your learning journey with detailed progress tracking'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900">
      {/* Navigation */}
      <nav className="bg-secondary-800/80 backdrop-blur-md border-b border-secondary-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-primary-400">LMS</div>
            <div className="flex gap-4">
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
              Transform Your Learning <span className="text-primary-400">Journey</span>
            </h1>
            <p className="text-lg text-secondary-300 mb-8">
              Discover, learn, and grow with our comprehensive Learning Management System. Access expert-led courses and take your skills to the next level.
            </p>
            <div className="flex gap-4">
              <Link to="/register">
                <Button size="lg" className="flex items-center gap-2">
                  Start Learning <MdArrowForward />
                </Button>
              </Link>
              <Button size="lg" variant="outlined">
                Explore Courses
              </Button>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="relative h-96 bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-2xl border border-primary-500/30 flex items-center justify-center"
          >
            <div className="text-6xl text-primary-400/30">📚</div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="bg-secondary-800 py-20 border-t border-secondary-700"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-4xl font-bold text-center text-white mb-16"
            variants={itemVariants}
          >
            Why Choose Our LMS?
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-secondary-900 rounded-lg p-8 border border-secondary-700 hover:border-primary-500 transition-colors"
                >
                  <Icon className="w-12 h-12 text-primary-400 mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-secondary-400">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center"
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold text-white mb-6">
          Ready to Start Your Learning Journey?
        </h2>
        <p className="text-xl text-secondary-300 mb-8">
          Join thousands of students and instructors on our platform
        </p>
        <Link to="/register">
          <Button size="lg">Create Your Account</Button>
        </Link>
      </motion.section>

      {/* Footer */}
      <footer className="bg-secondary-900 border-t border-secondary-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-secondary-400">
          <p>&copy; 2024 Learning Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;