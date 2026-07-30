/**
 * Certificates Page
 * Display user certificates
 * @component
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MdWorkspacePremium,
  MdDownload,
  MdShare,
  MdVerified,
  MdCalendarToday
} from 'react-icons/md';
import Layout from '@/components/common/Layout';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Skeleton from '@/components/common/Skeleton';
import EmptyState from '@/components/common/EmptyState';
import { useNotification } from '@/hooks/useNotification';
import { formatDate } from '@/utils/formatters';
import * as certificateService from '@/services/certificateService';

const CertificatesPage = () => {
  const { showSuccess, showError } = useNotification();
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, total: 0, pages: 0 });

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async (page = 1) => {
    try {
      setLoading(true);
      const response = await certificateService.getUserCertificates({
        page,
        limit: 9
      });
      setCertificates(response.data.certificates);
      setPagination(response.data.pagination);
    } catch (error) {
      showError('Failed to load certificates');
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-primary-500/20 rounded-lg">
              <MdWorkspacePremium className="text-primary-400 text-2xl" />
            </div>
            <h1 className="text-3xl font-bold text-white">Your Certificates</h1>
          </div>
          <p className="text-secondary-400 ml-14">
            Showcase your achievements and completed courses
          </p>
        </motion.div>

        {/* Certificates Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} variant="card" />
            ))}
          </div>
        ) : certificates.length === 0 ? (
          <EmptyState
            icon={MdWorkspacePremium}
            title="No certificates yet"
            description="Complete courses to earn certificates and showcase your achievements"
          />
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {certificates.map((cert) => (
              <motion.div key={cert._id} variants={itemVariants}>
                <Card className="h-full flex flex-col">
                  {/* Certificate Preview */}
                  <div className="aspect-video bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-lg border border-primary-500/30 flex items-center justify-center mb-4">
                    <div className="text-center">
                      <MdVerified className="text-4xl text-primary-400 mb-2 mx-auto" />
                      <p className="text-white font-semibold text-sm">
                        {cert.course?.title}
                      </p>
                    </div>
                  </div>

                  {/* Details */}
                  <h3 className="text-white font-semibold mb-2">
                    {cert.course?.title}
                  </h3>

                  <div className="space-y-2 mb-4 flex-1">
                    <div className="flex items-center gap-2 text-secondary-400 text-sm">
                      <MdCalendarToday size={16} />
                      <span>{formatDate(cert.issueDate)}</span>
                    </div>
                    <p className="text-secondary-400 text-sm">
                      Score: <span className="text-primary-400 font-semibold">
                        {cert.scorePercentage}%
                      </span>
                    </p>
                    <p className="text-secondary-500 text-xs">
                      Certificate: {cert.certificateNumber}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="flex-1 flex items-center justify-center gap-1"
                    >
                      <MdDownload size={16} /> Download
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="flex items-center justify-center gap-1"
                    >
                      <MdShare size={16} />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </Layout>
  );
};

export default CertificatesPage;