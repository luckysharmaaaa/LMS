/**
 * Course Reviews Component
 * Display and manage course reviews
 * @component
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MdStar,
  MdStarOutline,
  MdEdit,
  MdDelete,
  MdSend
} from 'react-icons/md';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import { useAuth } from '@/hooks/useAuth';
import { useNotification } from '@/hooks/useNotification';
import { formatDate } from '@/utils/formatters';
import * as reviewService from '@/services/reviewService';

const CourseReviews = ({ courseId }) => {
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();

  const [reviews, setReviews] = useState([]);
  const [userReview, setUserReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    comment: '',
    rating: 5,
    contentQuality: 5,
    instructorQuality: 5,
    valueMoney: 5,
    paceOfCourse: 5
  });

  useEffect(() => {
    fetchReviews();
  }, [courseId]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await reviewService.getCourseReviews(courseId, {
        page: 1,
        limit: 10
      });
      setReviews(response.data.reviews);

      // Check if user has existing review
      const existing = response.data.reviews.find((r) => r.user._id === user?.userId);
      if (existing) {
        setUserReview(existing);
        setFormData({
          title: existing.title,
          comment: existing.comment,
          rating: existing.rating,
          contentQuality: existing.contentQuality,
          instructorQuality: existing.instructorQuality,
          valueMoney: existing.valueMoney,
          paceOfCourse: existing.paceOfCourse
        });
      }
    } catch (error) {
      showError('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async () => {
    try {
      if (isEditing && userReview) {
        await reviewService.updateReview(userReview._id, formData);
        showSuccess('Review updated successfully!');
      } else {
        await reviewService.createReview({
          ...formData,
          courseId
        });
        showSuccess('Review posted successfully!');
      }
      setShowReviewModal(false);
      fetchReviews();
    } catch (error) {
      showError('Failed to submit review');
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;

    try {
      await reviewService.deleteReview(reviewId);
      showSuccess('Review deleted successfully!');
      fetchReviews();
    } catch (error) {
      showError('Failed to delete review');
    }
  };

  const StarRating = ({ value, onChange, readOnly = false }) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => !readOnly && onChange(star)}
          className="transition-transform hover:scale-110"
        >
          {star <= value ? (
            <MdStar className="text-warning-400 text-xl" />
          ) : (
            <MdStarOutline className="text-secondary-500 text-xl" />
          )}
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Review Summary */}
      <Card>
        <h2 className="text-xl font-bold text-white mb-4">Course Reviews</h2>

        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-3xl font-bold text-white">4.5</p>
              <p className="text-secondary-400 text-sm">out of 5</p>
            </div>
            <div>
              <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) =>
                  star <= 4 ? (
                    <MdStar key={star} className="text-warning-400 text-lg" />
                  ) : (
                    <MdStarOutline key={star} className="text-secondary-500 text-lg" />
                  )
                )}
              </div>
              <p className="text-secondary-400 text-sm">2,453 reviews</p>
            </div>
          </div>

          <Button
            onClick={() => {
              setIsEditing(!!userReview);
              setShowReviewModal(true);
            }}
          >
            {userReview ? 'Edit Your Review' : 'Write a Review'}
          </Button>
        </div>

        {/* Rating Breakdown */}
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center gap-3">
              <span className="text-secondary-400 w-12">{rating} star</span>
              <div className="flex-1 h-2 bg-secondary-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${rating * 20}%` }}
                  transition={{ duration: 0.6 }}
                />
              </div>
              <span className="text-secondary-400 text-sm w-12">
                {Math.round(rating * 20)}%
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <motion.div
            key={review._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              {/* Review Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center">
                    <span className="text-primary-400 font-semibold">
                      {review.user?.firstName?.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">
                      {review.user?.firstName} {review.user?.lastName}
                    </p>
                    <p className="text-secondary-400 text-xs">
                      {formatDate(review.createdAt)}
                    </p>
                  </div>
                </div>

                {review.user._id === user?.userId && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setUserReview(review);
                        setIsEditing(true);
                        setShowReviewModal(true);
                      }}
                      className="p-1 hover:bg-secondary-700 rounded transition-colors"
                    >
                      <MdEdit className="text-secondary-400" size={18} />
                    </button>
                    <button
                      onClick={() => handleDeleteReview(review._id)}
                      className="p-1 hover:bg-secondary-700 rounded transition-colors"
                    >
                      <MdDelete className="text-error-400" size={18} />
                    </button>
                  </div>
                )}
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) =>
                  star <= review.rating ? (
                    <MdStar key={star} className="text-warning-400" size={16} />
                  ) : (
                    <MdStarOutline key={star} className="text-secondary-500" size={16} />
                  )
                )}
              </div>

              {/* Review Content */}
              <h4 className="text-white font-semibold mb-2">{review.title}</h4>
              <p className="text-secondary-300 mb-4">{review.comment}</p>

              {/* Helpful */}
              <div className="flex gap-4 text-secondary-400 text-sm">
                <button className="hover:text-primary-400 transition-colors">
                  Helpful ({review.helpful})
                </button>
                <button className="hover:text-primary-400 transition-colors">
                  Not Helpful ({review.notHelpful})
                </button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Review Modal */}
      <Modal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        title={isEditing ? 'Edit Review' : 'Write a Review'}
        size="lg"
      >
        <div className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-white font-semibold mb-2">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  title: e.target.value
                }))
              }
              placeholder="Summary of your review"
              className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Rating */}
          <div>
            <label className="block text-white font-semibold mb-2">Rating</label>
            <StarRating
              value={formData.rating}
              onChange={(val) =>
                setFormData((prev) => ({
                  ...prev,
                  rating: val
                }))
              }
            />
          </div>

          {/* Comment */}
          <div>
            <label className="block text-white font-semibold mb-2">
              Your Review
            </label>
            <textarea
              value={formData.comment}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  comment: e.target.value
                }))
              }
              placeholder="Share your experience with this course..."
              className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none min-h-32"
            />
          </div>

          {/* Footer Action */}
          <Button
            onClick={handleSubmitReview}
            className="w-full flex items-center justify-center gap-2"
          >
            <MdSend /> Submit Review
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default CourseReviews;