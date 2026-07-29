/**
 * Quiz Taking Interface
 * Interface for taking quizzes
 * @component
 */

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MdArrowBack,
  MdCheckCircle,
  MdTimer,
  MdNavigateNext,
  MdNavigateBefore
} from 'react-icons/md';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import ProgressBar from '@/components/common/ProgressBar';
import Alert from '@/components/common/Alert';
import Skeleton from '@/components/common/Skeleton';
import Loader from '@/components/common/Loader';
import { useNotification } from '@/hooks/useNotification';
import * as quizService from '@/services/quizService';

const QuizInterface = () => {
  const { quizId, submissionId } = useParams();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();

  const [quiz, setQuiz] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isStarting, setIsStarting] = useState(!submissionId);

  useEffect(() => {
    fetchQuizData();
  }, [quizId, submissionId]);

  useEffect(() => {
    if (!timeRemaining || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining]);

  const fetchQuizData = async () => {
    try {
      setLoading(true);

      const quizData = await quizService.getQuizById(quizId);
      setQuiz(quizData.data);

      if (submissionId) {
        // Load existing submission
        setSubmission({ _id: submissionId });
      }

      if (quizData.data.timeLimit) {
        setTimeRemaining(quizData.data.timeLimit * 60);
      }
    } catch (error) {
      console.error('Error fetching quiz:', error);
      showError('Failed to load quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuiz = async () => {
    try {
      setSubmitting(true);
      const response = await quizService.startAttempt(quizId);
      setSubmission(response.data);
      setIsStarting(false);
    } catch (error) {
      showError('Failed to start quiz');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAnswerSelect = (questionId, selectedOptions) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: selectedOptions
    }));
  };

  const handleSubmitQuiz = async () => {
    try {
      if (!submission) return;

      setSubmitting(true);

      const answersArray = quiz.questions.map((q) => ({
        questionId: q._id,
        selectedOptions: answers[q._id] || []
      }));

      const response = await quizService.submitQuiz(submission._id, {
        answers: answersArray
      });

      showSuccess('Quiz submitted successfully!');
      navigate(`/quiz-result/${submission._id}`, {
        state: { result: response.data }
      });
    } catch (error) {
      showError('Failed to submit quiz');
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs
        .toString()
        .padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary-900 flex items-center justify-center">
        <Skeleton variant="card" />
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="min-h-screen bg-secondary-900 flex items-center justify-center p-4">
        <Card className="text-center p-8">
          <h1 className="text-2xl font-bold text-white mb-2">Quiz not found</h1>
          <p className="text-secondary-400 mb-4">This quiz doesn't exist.</p>
          <Button onClick={() => navigate(-1)}>
            <MdArrowBack /> Go Back
          </Button>
        </Card>
      </div>
    );
  }

  // Start Screen
  if (isStarting) {
    return (
      <div className="min-h-screen bg-secondary-900 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full"
        >
          <Card className="p-8">
            <button
              onClick={() => navigate(-1)}
              className="mb-6 flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors"
            >
              <MdArrowBack /> Back
            </button>

            <h1 className="text-3xl font-bold text-white mb-4">{quiz.title}</h1>
            <p className="text-secondary-300 mb-6">{quiz.description}</p>

            {/* Quiz Details */}
            <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-secondary-700/50 rounded-lg">
              <div>
                <p className="text-secondary-400 text-sm">Questions</p>
                <p className="text-white text-2xl font-bold">
                  {quiz.questions?.length || 0}
                </p>
              </div>
              <div>
                <p className="text-secondary-400 text-sm">Total Marks</p>
                <p className="text-white text-2xl font-bold">{quiz.totalMarks}</p>
              </div>
              <div>
                <p className="text-secondary-400 text-sm">Passing Score</p>
                <p className="text-white text-2xl font-bold">{quiz.passingScore}%</p>
              </div>
              <div>
                <p className="text-secondary-400 text-sm">Time Limit</p>
                <p className="text-white text-2xl font-bold">
                  {quiz.timeLimit ? `${quiz.timeLimit} min` : 'Unlimited'}
                </p>
              </div>
            </div>

            {/* Instructions */}
            <Alert
              type="info"
              title="Before you start"
              message="Make sure you have a stable internet connection. You can retake this quiz if needed."
              closeable={false}
            />

            <Button
              size="lg"
              onClick={handleStartQuiz}
              loading={submitting}
              disabled={submitting}
              className="w-full mt-8"
            >
              Start Quiz
            </Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  // Quiz Taking Screen
  const currentQuestion = quiz.questions?.[currentQuestionIndex];
  const totalQuestions = quiz.questions?.length || 0;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  return (
    <div className="min-h-screen bg-secondary-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <div>
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to exit? Your answers will be lost.')) {
                  navigate(-1);
                }
              }}
              className="flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors mb-2"
            >
              <MdArrowBack /> Exit Quiz
            </button>
            <h1 className="text-2xl font-bold text-white">{quiz.title}</h1>
          </div>

          {timeRemaining !== null && (
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                timeRemaining < 300
                  ? 'bg-error-900/20 border border-error-500/30'
                  : 'bg-secondary-700/50'
              }`}
            >
              <MdTimer
                className={timeRemaining < 300 ? 'text-error-500' : 'text-primary-400'}
                size={20}
              />
              <span className={timeRemaining < 300 ? 'text-error-400' : 'text-white'}>
                {formatTime(timeRemaining)}
              </span>
            </div>
          )}
        </motion.div>

        {/* Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-secondary-400 text-sm">
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
            <span className="text-primary-400 font-semibold">{Math.round(progress)}%</span>
          </div>
          <ProgressBar progress={progress} showLabel={false} size="sm" />
        </motion.div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="mb-8">
              <h2 className="text-xl font-bold text-white mb-6">
                {currentQuestion?.questionText}
              </h2>

              {/* MCQ Options */}
              {(currentQuestion?.questionType === 'mcq' ||
                currentQuestion?.questionType === 'multiple_correct') && (
                <div className="space-y-3">
                  {currentQuestion?.options?.map((option, index) => (
                    <motion.button
                      key={option._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => {
                        if (currentQuestion.questionType === 'mcq') {
                          handleAnswerSelect(currentQuestion._id, [option._id]);
                        } else {
                          const current = answers[currentQuestion._id] || [];
                          const updated = current.includes(option._id)
                            ? current.filter((id) => id !== option._id)
                            : [...current, option._id];
                          handleAnswerSelect(currentQuestion._id, updated);
                        }
                      }}
                      className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                        answers[currentQuestion._id]?.includes(option._id)
                          ? 'border-primary-500 bg-primary-500/10'
                          : 'border-secondary-600 bg-secondary-700/30 hover:border-secondary-500'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                            answers[currentQuestion._id]?.includes(option._id)
                              ? 'bg-primary-500 border-primary-500'
                              : 'border-secondary-600'
                          }`}
                        >
                          {answers[currentQuestion._id]?.includes(option._id) && (
                            <MdCheckCircle className="text-white" size={16} />
                          )}
                        </div>
                        <span className="text-white">{option.text}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}

              {/* Short Answer */}
              {currentQuestion?.questionType === 'short_answer' && (
                <input
                  type="text"
                  placeholder="Enter your answer..."
                  value={answers[currentQuestion._id] || ''}
                  onChange={(e) =>
                    handleAnswerSelect(currentQuestion._id, e.target.value)
                  }
                  className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              )}

              {/* Essay */}
              {currentQuestion?.questionType === 'essay' && (
                <textarea
                  placeholder="Enter your answer..."
                  value={answers[currentQuestion._id] || ''}
                  onChange={(e) =>
                    handleAnswerSelect(currentQuestion._id, e.target.value)
                  }
                  className="w-full px-4 py-2 bg-secondary-900 border border-secondary-600 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-32 resize-none"
                />
              )}
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-4"
        >
          <Button
            variant="secondary"
            onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2"
          >
            <MdNavigateBefore /> Previous
          </Button>

          {currentQuestionIndex === totalQuestions - 1 ? (
            <Button
              onClick={handleSubmitQuiz}
              loading={submitting}
              disabled={submitting}
              className="flex-1 flex items-center justify-center gap-2"
            >
              <MdCheckCircle /> Submit Quiz
            </Button>
          ) : (
            <Button
              onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
              className="flex-1 flex items-center justify-center gap-2"
            >
              Next <MdNavigateNext />
            </Button>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default QuizInterface;