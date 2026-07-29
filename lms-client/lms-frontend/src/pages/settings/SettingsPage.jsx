/**
 * Settings Page
 * User preferences and settings
 * @component
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MdBrightness4,
  MdLanguage,
  MdNotifications,
  MdSave,
  MdSecurityCheckmark,
  MdDarkMode
} from 'react-icons/md';
import Layout from '@/components/common/Layout';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Tabs from '@/components/common/Tabs';
import { useAuth } from '@/hooks/useAuth';
import { useNotification } from '@/hooks/useNotification';
import { useContext } from 'react';
import ThemeContext from '@/contexts/ThemeContext';
import { THEMES } from '@/utils/constants';
import * as userService from '@/services/userService';

const SettingsPage = () => {
  const { user, updateUser } = useAuth();
  const { theme, setTheme } = useContext(ThemeContext);
  const { showSuccess, showError } = useNotification();

  const [loading, setLoading] = useState(false);
  const [preferences, setPreferences] = useState({
    theme: user?.preferences?.theme || THEMES.DARK,
    language: user?.preferences?.language || 'en',
    emailNotifications: user?.preferences?.emailNotifications ?? true,
    pushNotifications: user?.preferences?.pushNotifications ?? true,
    courseUpdates: user?.preferences?.courseUpdates ?? true
  });

  const handlePreferenceChange = (field, value) => {
    setPreferences((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSavePreferences = async () => {
    try {
      setLoading(true);
      const response = await userService.updatePreferences(preferences);
      updateUser(response.data);
      if (preferences.theme !== theme) {
        setTheme(preferences.theme);
      }
      showSuccess('Preferences saved successfully!');
    } catch (error) {
      showError('Failed to save preferences');
    } finally {
      setLoading(false);
    }
  };

  const generalTab = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Theme Setting */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary-500/20 rounded-lg">
              <MdBrightness4 className="text-primary-400 text-xl" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Theme</h3>
              <p className="text-secondary-400 text-sm">Choose your preferred theme</p>
            </div>
          </div>
          <select
            value={preferences.theme}
            onChange={(e) => handlePreferenceChange('theme', e.target.value)}
            className="px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value={THEMES.DARK}>Dark</option>
            <option value={THEMES.LIGHT}>Light</option>
          </select>
        </div>
      </Card>

      {/* Language Setting */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary-500/20 rounded-lg">
              <MdLanguage className="text-primary-400 text-xl" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Language</h3>
              <p className="text-secondary-400 text-sm">Select your preferred language</p>
            </div>
          </div>
          <select
            value={preferences.language}
            onChange={(e) => handlePreferenceChange('language', e.target.value)}
            className="px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </select>
        </div>
      </Card>

      {/* Save Button */}
      <Button
        onClick={handleSavePreferences}
        loading={loading}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2"
      >
        <MdSave /> Save General Settings
      </Button>
    </motion.div>
  );

  const notificationsTab = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Email Notifications */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-success-500/20 rounded-lg">
              <MdNotifications className="text-success-400 text-xl" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Email Notifications</h3>
              <p className="text-secondary-400 text-sm">Receive updates via email</p>
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={preferences.emailNotifications}
              onChange={(e) =>
                handlePreferenceChange('emailNotifications', e.target.checked)
              }
              className="w-5 h-5 accent-primary-500"
            />
          </label>
        </div>
      </Card>

      {/* Push Notifications */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-info-500/20 rounded-lg">
              <MdNotifications className="text-info-400 text-xl" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Push Notifications</h3>
              <p className="text-secondary-400 text-sm">Get instant alerts on your device</p>
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={preferences.pushNotifications}
              onChange={(e) =>
                handlePreferenceChange('pushNotifications', e.target.checked)
              }
              className="w-5 h-5 accent-primary-500"
            />
          </label>
        </div>
      </Card>

      {/* Course Updates */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-warning-500/20 rounded-lg">
              <MdNotifications className="text-warning-400 text-xl" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Course Updates</h3>
              <p className="text-secondary-400 text-sm">Notifications about courses you're enrolled in</p>
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={preferences.courseUpdates}
              onChange={(e) =>
                handlePreferenceChange('courseUpdates', e.target.checked)
              }
              className="w-5 h-5 accent-primary-500"
            />
          </label>
        </div>
      </Card>

      {/* Save Button */}
      <Button
        onClick={handleSavePreferences}
        loading={loading}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2"
      >
        <MdSave /> Save Notification Settings
      </Button>
    </motion.div>
  );

  const securityTab = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <Card>
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-primary-500/20 rounded-lg">
            <MdSecurityCheckmark className="text-primary-400 text-xl" />
          </div>
          <div>
            <h3 className="text-white font-semibold">Change Password</h3>
            <p className="text-secondary-400 text-sm">Update your account password</p>
          </div>
        </div>
        <Button variant="secondary" className="w-full">
          Change Password
        </Button>
      </Card>

      <Card>
        <h3 className="text-white font-semibold mb-4">Active Sessions</h3>
        <div className="space-y-3">
          <div className="p-4 bg-secondary-700/50 rounded-lg flex items-center justify-between">
            <div>
              <p className="text-white font-semibold">Current Device</p>
              <p className="text-secondary-400 text-sm">Chrome on Windows</p>
            </div>
            <span className="text-success-400 text-sm">Active</span>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  const tabsContent = [
    { label: 'General', content: generalTab },
    { label: 'Notifications', content: notificationsTab },
    { label: 'Security', content: securityTab }
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
          <p className="text-secondary-400">Manage your account preferences and settings</p>
        </motion.div>

        <Tabs tabs={tabsContent} defaultTab={0} />
      </div>
    </Layout>
  );
};

export default SettingsPage;