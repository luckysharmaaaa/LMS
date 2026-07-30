/**
 * Course Discussion Component
 * Course discussions and Q&A
 * @component
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MdForum,
  MdThumbUp,
  MdThumbUpOutlined,
  MdDelete,
  MdSend,
  MdCheckCircle
} from 'react-icons/md';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Skeleton from '@/components/common/Skeleton';
import EmptyState from '@/components/common/EmptyState';
import { useAuth } from '@/hooks/useAuth';
import { useNotification } from '@/hooks/useNotification';
import { formatDate, formatRelativeTime } from '@/utils/formatters';
import * as discussionService from '@/services/discussionService';

const CourseDiscussion = ({ courseId, lessonId }) => {
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();

  const [discussions, setDiscussions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newQuestion, setNewQuestion] = useState('');
  const [newQuestionTitle, setNewQuestionTitle] = useState('');

  useEffect(() => {
    fetchDiscussions();
  }, [courseId, lessonId]);

  const fetchDiscussions = async () => {
    try {
      setLoading(true);
      const response = await discussionService.getCourseDiscussions(courseId, {
        page: 1,
        limit: 20,
        lessonId
      });
      setDiscussions(response.data.discussions);
    } catch (error) {
      showError('Failed to load discussions');
    } finally {
      setLoading(false);
    }
  };

  const handlePostQuestion = async () => {
    if (!newQuestion.trim() || !newQuestionTitle.trim()) {
      showError('Please fill in all fields');
      return;
    }

    try {
      await discussionService.createDiscussion(courseId, {
        courseId,
        lessonId,
        title: newQuestionTitle,
        message: newQuestion,
        discussionType: 'question'
      });

      showSuccess('Question posted successfully!');
      setNewQuestion('');
      setNewQuestionTitle('');
      fetchDiscussions();
    } catch (error) {
      showError('Failed to post question');
    }
  };

  const handleLike = async (discussionId, isLiked) => {
    try {
      if (isLiked) {
        await discussionService.unlikeDiscussion(discussionId);
      } else {
        await discussionService.likeDiscussion(discussionId);
      }
      fetchDiscussions();
    } catch (error) {
      showError('Failed to update like');
    }
  };

  const handleDelete = async (discussionId) => {
    if (!window.confirm('Delete this discussion?')) return;

    try {
      await discussionService.deleteDiscussion(discussionId);
      showSuccess('Discussion deleted');
      fetchDiscussions();
    } catch (error) {
      showError('Failed to delete discussion');
    }
  };

  return (
    <div className="space-y-6">
      {/* Post New Question */}
      <Card>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <MdForum /> Ask a Question
        </h2>

        <div className="space-y-3">
          <input
            type="text"
            value={newQuestionTitle}
            onChange={(e) => setNewQuestionTitle(e.target.value)}
            placeholder="Question title..."
            className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />

          <textarea
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="Describe your question in detail..."
            className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none min-h-24"
          />

          <Button
            onClick={handlePostQuestion}
            className="w-full flex items-center justify-center gap-2"
          >
            <MdSend /> Post Question
          </Button>
        </div>
      </Card>

      {/* Discussions List */}
      {loading ? (
        <Skeleton variant="card" count={3} />
      ) : discussions.length === 0 ? (
        <EmptyState
          icon={MdForum}
          title="No discussions yet"
          description="Be the first to ask a question about this lesson"
        />
      ) : (
        <div className="space-y-4">
          {discussions.map((discussion) => (
            <motion.div
              key={discussion._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center">
                      <span className="text-primary-400 font-semibold">
                        {discussion.user?.firstName?.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">
                        {discussion.user?.firstName} {discussion.user?.lastName}
                      </p>
                      <p className="text-secondary-400 text-xs">
                        {formatRelativeTime(discussion.createdAt)}
                      </p>
                    </div>
                  </div>

                  {discussion.user._id === user?.userId && (
                    <button
                      onClick={() => handleDelete(discussion._id)}
                      className="p-1 hover:bg-secondary-700 rounded transition-colors"
                    >
                      <MdDelete className="text-error-400" size={18} />
                    </button>
                  )}
                </div>

                {/* Content */}
                <h3 className="text-white font-semibold mb-2">{discussion.title}</h3>
                <p className="text-secondary-300 mb-4">{discussion.message}</p>

                {/* Status */}
                {discussion.isAnswered && (
                  <div className="mb-4 flex items-center gap-2 text-success-400 text-sm">
                    <MdCheckCircle /> Answered
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() =>
                      handleLike(discussion._id, discussion.likedBy?.includes(user?.userId))
                    }
                    className="flex items-center gap-1 text-secondary-400 hover:text-primary-400 transition-colors"
                  >
                    {discussion.likedBy?.includes(user?.userId) ? (
                      <MdThumbUp size={18} />
                    ) : (
                      <MdThumbUpOutlined size={18} />
                    )}
                    <span className="text-sm">{discussion.likes}</span>
                  </button>

                  <span className="text-secondary-500 text-sm">
                    {discussion.replies?.length} replies
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseDiscussion;