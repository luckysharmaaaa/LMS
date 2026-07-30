/**
 * Admin Dashboard Page
 * Main dashboard for admin users
 * @component
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MdPeople,
  MdSchool,
  MdTrendingUp,
  MdAttachMoney,
  MdBarChart,
MdVisibility,
  MdDownload
} from 'react-icons/md';
import Layout from '@/components/common/Layout';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Breadcrumb from '@/components/common/Breadcrumb';

const StatCard = ({ icon: Icon, label, value, trend, color }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
    >
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-gradient-to-br from-white to-transparent" />
        <div className="flex items-start justify-between">
          <div>
            <p className="text-secondary-400 text-sm font-medium">{label}</p>
            <p className="text-3xl font-bold text-white mt-2">{value}</p>
            {trend && (
              <p className={`text-xs mt-2 ${trend > 0 ? 'text-success-400' : 'text-error-400'}`}>
                {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last month
              </p>
            )}
          </div>
          <div
            className="p-3 rounded-lg"
            style={{ backgroundColor: `${color}20` }}
          >
            <Icon className="text-2xl" style={{ color }} />
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 1250,
    totalCourses: 48,
    totalEnrollments: 3420,
    totalRevenue: 54320,
    activeUsers: 842,
    completedCourses: 1203
  });

  const breadcrumbItems = [
    { label: 'Dashboard', path: '/dashboard' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  return (
    <Layout breadcrumb={<Breadcrumb items={breadcrumbItems} />}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-secondary-400">Welcome back! Here's your platform overview.</p>
        </div>

        {/* Statistics Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <StatCard
            icon={MdPeople}
            label="Total Users"
            value={stats.totalUsers.toLocaleString()}
            trend={12}
            color="#0ea5e9"
          />
          <StatCard
            icon={MdSchool}
            label="Total Courses"
            value={stats.totalCourses}
            trend={5}
            color="#f59e0b"
          />
          <StatCard
            icon={MdTrendingUp}
            label="Total Enrollments"
            value={stats.totalEnrollments.toLocaleString()}
            trend={18}
            color="#22c55e"
          />
          <StatCard
            icon={MdAttachMoney}
            label="Total Revenue"
            value={`$${stats.totalRevenue.toLocaleString()}`}
            trend={25}
            color="#8b5cf6"
          />
          <StatCard
            icon={MdVisibility}
            label="Active Users"
            value={stats.activeUsers.toLocaleString()}
            trend={8}
            color="#ec4899"
          />
          <StatCard
            icon={MdBarChart}
            label="Completed Courses"
            value={stats.completedCourses.toLocaleString()}
            trend={15}
            color="#06b6d4"
          />
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button variant="outlined" className="justify-center gap-2">
                <MdPeople /> Manage Users
              </Button>
              <Button variant="outlined" className="justify-center gap-2">
                <MdSchool /> View Courses
              </Button>
              <Button variant="outlined" className="justify-center gap-2">
                <MdBarChart /> View Reports
              </Button>
              <Button variant="outlined" className="justify-center gap-2">
                <MdDownload /> Export Data
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card>
            <h2 className="text-xl font-semibold text-white mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="flex items-center justify-between py-3 border-b border-secondary-700 last:border-0">
                  <div>
                    <p className="text-secondary-200">New user registration</p>
                    <p className="text-xs text-secondary-500">2 hours ago</p>
                  </div>
                  <span className="text-success-400 text-sm">Completed</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;