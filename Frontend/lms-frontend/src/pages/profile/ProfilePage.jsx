/**
 * Profile Page
 * User profile display and editing
 * @component
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MdPerson,
  MdEmail,
  MdPhone,
  MdLocationOn,
  MdEdit,
  MdSave,
  MdCancel,
  MdLink
} from 'react-icons/md';
import Layout from '@/components/common/Layout';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Tabs from '@/components/common/Tabs';
import { useAuth } from '@/hooks/useAuth';
import { useNotification } from '@/hooks/useNotification';
import Skeleton from '@/components/common/Skeleton';
import * as userService from '@/services/userService';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const { showSuccess, showError } = useNotification();

  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    bio: user?.bio || '',
    phone: user?.phone || '',
    country: user?.country || '',
    city: user?.city || '',
    socialLinks: user?.socialLinks || {
      linkedIn: '',
      twitter: '',
      github: '',
      website: ''
    }
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('social_')) {
      const platform = name.split('_')[1];
      setFormData((prev) => ({
        ...prev,
        socialLinks: {
          ...prev.socialLinks,
          [platform]: value
        }
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSaveProfile = async () => {
    try {
      setLoading(true);
      const response = await userService.updateProfile(formData);
      updateUser(response.data);
      showSuccess('Profile updated successfully!');
      setEditing(false);
    } catch (error) {
      showError('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const profileTab = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Profile Header */}
      <Card>
        <div className="flex items-center gap-6 mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white text-3xl font-bold">
            {user?.firstName?.charAt(0)}
            {user?.lastName?.charAt(0)}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">
              {user?.firstName} {user?.lastName}
            </h1>
            <p className="text-secondary-400 capitalize">{user?.role}</p>
            <p className="text-secondary-500 text-sm mt-1">{user?.email}</p>
          </div>
        </div>

        {!editing && (
          <Button onClick={() => setEditing(true)} className="flex items-center gap-2">
            <MdEdit /> Edit Profile
          </Button>
        )}
      </Card>

      {/* Profile Form */}
      {editing && (
        <Card>
          <h2 className="text-xl font-bold text-white mb-6">Edit Profile</h2>

          <div className="space-y-4">
            {/* First Name */}
            <div>
              <label className="block text-white font-semibold mb-2">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-white font-semibold mb-2">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Bio */}
            <div>
              <label className="block text-white font-semibold mb-2">Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Tell us about yourself..."
                className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none min-h-32"
              />
            </div>

            {/* Contact Info */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-semibold mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            {/* City */}
            <div>
              <label className="block text-white font-semibold mb-2">City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Social Links */}
            <div className="border-t border-secondary-700 pt-4">
              <h3 className="text-lg font-semibold text-white mb-4">Social Links</h3>
              <div className="space-y-4">
                {Object.entries(formData.socialLinks || {}).map(([platform, value]) => (
                  <div key={platform}>
                    <label className="block text-white font-semibold mb-2 capitalize">
                      {platform}
                    </label>
                    <input
                      type="url"
                      name={`social_${platform}`}
                      value={value}
                      onChange={handleInputChange}
                      placeholder={`https://${platform}.com/username`}
                      className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                variant="secondary"
                onClick={() => setEditing(false)}
                className="flex-1 flex items-center justify-center gap-2"
              >
                <MdCancel /> Cancel
              </Button>
              <Button
                onClick={handleSaveProfile}
                loading={loading}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2"
              >
                <MdSave /> Save Changes
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Activity Stats */}
      <Card>
        <h2 className="text-xl font-bold text-white mb-6">Statistics</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-secondary-700/50 rounded-lg">
            <p className="text-3xl font-bold text-primary-400">
              {user?.totalCoursesEnrolled || 0}
            </p>
            <p className="text-secondary-400 text-sm mt-1">Courses Enrolled</p>
          </div>
          <div className="text-center p-4 bg-secondary-700/50 rounded-lg">
            <p className="text-3xl font-bold text-success-400">
              {user?.totalCoursesCompleted || 0}
            </p>
            <p className="text-secondary-400 text-sm mt-1">Completed</p>
          </div>
          <div className="text-center p-4 bg-secondary-700/50 rounded-lg">
            <p className="text-3xl font-bold text-warning-400">
              {user?.totalCoursesTaught || 0}
            </p>
            <p className="text-secondary-400 text-sm mt-1">Courses Taught</p>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  const certificatesTab = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <p className="text-secondary-400">Your certificates will appear here</p>
    </motion.div>
  );

  const tabsContent = [
    { label: 'Profile', content: profileTab },
    { label: 'Certificates', content: certificatesTab }
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-6">
        <Tabs tabs={tabsContent} defaultTab={0} />
      </div>
    </Layout>
  );
};

export default ProfilePage;