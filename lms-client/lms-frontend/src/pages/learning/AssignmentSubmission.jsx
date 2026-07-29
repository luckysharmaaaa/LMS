/**
 * Assignment Submission Page
 * Interface for submitting assignments
 * @component
 */

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MdArrowBack,
  MdCloudUpload,
  MdDelete,
  MdCheckCircle,
  MdSchedule,
  MdDescription
} from 'react-icons/md';
import Layout from '@/components/common/Layout';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Alert from '@/components/common/Alert';
import Skeleton from '@/components/common/Skeleton';
import { useNotification } from '@/hooks/useNotification';
import { formatDate } from '@/utils/formatters';
import * as assignmentService from '@/services/assignmentService';

const AssignmentSubmission = () => {
  const { assignmentId } = useParams();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();

  const [assignment, setAssignment] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [textContent, setTextContent] = useState('');
  const [files, setFiles] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  useEffect(() => {
    fetchAssignmentData();
  }, [assignmentId]);

  const fetchAssignmentData = async () => {
    try {
      setLoading(true);

      const assignmentData = await assignmentService.getAssignmentById(
        assignmentId
      );
      setAssignment(assignmentData.data);

      const submissionData = await assignmentService.getUserSubmission(
        assignmentId
      );
      if (submissionData.data) {
        setSubmission(submissionData.data);
        setTextContent(submissionData.data.textSubmission || '');
        setUploadedFiles(submissionData.data.files || []);
      }
    } catch (error) {
      console.error('Error fetching assignment:', error);
      showError('Failed to load assignment');
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  const handleRemoveFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    try {
      if (!textContent && files.length === 0 && uploadedFiles.length === 0) {
        showError('Please provide some content or upload files');
        return;
      }

      setSubmitting(true);

      const submitData = {
        textSubmission: textContent || null,
        files: uploadedFiles // In a real app, files would be uploaded first
      };

      await assignmentService.submitAssignment(assignmentId, submitData);
      showSuccess('Assignment submitted successfully!');
      navigate(-1);
    } catch (error) {
      showError('Failed to submit assignment');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="p-6">
          <Skeleton variant="card" />
          <Skeleton variant="text" count={5} className="mt-6" />
        </div>
      </Layout>
    );
  }

  if (!assignment) {
    return (
      <Layout>
        <div className="p-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-2">
              Assignment not found
            </h1>
            <Button onClick={() => navigate(-1)}>
              <MdArrowBack /> Go Back
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  const isLate = new Date() > new Date(assignment.dueDate);
  const isSubmitted = submission?.status !== 'not_submitted';

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors"
        >
          <MdArrowBack /> Back
        </button>

        {/* Assignment Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  {assignment.title}
                </h1>
                <p className="text-secondary-400">{assignment.description}</p>
              </div>
              {isSubmitted && (
                <div className="flex items-center gap-2 px-3 py-1 bg-success-900/20 border border-success-500/30 rounded-lg">
                  <MdCheckCircle className="text-success-500" />
                  <span className="text-success-400 text-sm font-semibold">
                    Submitted
                  </span>
                </div>
              )}
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-secondary-700/50 rounded-lg">
              <div>
                <p className="text-secondary-400 text-sm">Due Date</p>
                <p className="text-white font-semibold flex items-center gap-2">
                  <MdSchedule className={isLate ? 'text-error-500' : 'text-primary-400'} />
                  {formatDate(assignment.dueDate)}
                </p>
              </div>
              <div>
                <p className="text-secondary-400 text-sm">Total Marks</p>
                <p className="text-white font-semibold">{assignment.totalMarks}</p>
              </div>
            </div>

            {isLate && !isSubmitted && (
              <Alert
                type="warning"
                title="Late Submission"
                message={`This assignment was due on ${formatDate(assignment.dueDate)}. Late submissions may incur a ${assignment.latePenalty}% penalty.`}
                closeable={false}
                className="mt-4"
              />
            )}
          </Card>
        </motion.div>

        {/* Instructions */}
        {assignment.instructions && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <MdDescription /> Instructions
              </h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-secondary-300">{assignment.instructions}</p>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Submission Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <h2 className="text-xl font-bold text-white mb-6">Your Submission</h2>

            {/* Text Content */}
            {assignment.requiresTextSubmission && (
              <div className="mb-6">
                <label className="block text-white font-semibold mb-3">
                  Submission Text
                </label>
                <textarea
                  value={textContent}
                  onChange={(e) => setTextContent(e.target.value)}
                  placeholder="Enter your assignment text here..."
                  className="w-full px-4 py-3 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none min-h-64"
                />
              </div>
            )}

            {/* File Upload */}
            {assignment.allowFileUpload && (
              <div className="mb-6">
                <label className="block text-white font-semibold mb-3">
                  Upload Files
                </label>

                {/* Upload Area */}
                <label className="border-2 border-dashed border-secondary-600 rounded-lg p-8 text-center cursor-pointer hover:border-primary-500 transition-colors block">
                  <input
                    type="file"
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                    accept={assignment.allowedFileTypes?.join(',')}
                  />
                  <MdCloudUpload className="w-12 h-12 mx-auto text-secondary-500 mb-3" />
                  <p className="text-white font-semibold mb-1">
                    Drop files here or click to upload
                  </p>
                  <p className="text-secondary-400 text-sm">
                    Allowed types: {assignment.allowedFileTypes?.join(', ') || 'All'}
                  </p>
                </label>

                {/* File List */}
                {[...uploadedFiles, ...files].length > 0 && (
                  <div className="mt-4 space-y-2">
                    <p className="text-secondary-400 text-sm">Files:</p>
                    {[...uploadedFiles, ...files].map((file, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center justify-between p-3 bg-secondary-700/50 rounded-lg"
                      >
                        <span className="text-white text-sm">
                          {typeof file === 'string' ? file : file.name}
                        </span>
                        <button
                          onClick={() => handleRemoveFile(index)}
                          className="text-error-500 hover:text-error-400 transition-colors"
                        >
                          <MdDelete />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                variant="secondary"
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                loading={submitting}
                disabled={submitting}
                className="flex-1"
              >
                <MdCheckCircle /> Submit Assignment
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default AssignmentSubmission;