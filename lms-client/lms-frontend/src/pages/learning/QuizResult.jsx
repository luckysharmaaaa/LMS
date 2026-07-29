/**
 * Quiz Result Page
 * Displays quiz submission results
 * @component
 */

import React, { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MdCheckCircle,
  MdCancel,
  MdArrowBack,
  MdDownload,
  MdRefresh
} from 'react-icons/md';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import ProgressBar from '@/components/common/ProgressBar';

const QuizResult = () => {
  const { submissionId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const [result, setResult] = useState(state?.result || null);

  useEffect(() => {
    if (!result) {
      // Fetch result data if not passed in state
      // TODO: Fetch from API
    }
  }, []);

  if (!result) {
    return (
      <div className="min-h-screen bg-secondary-900 flex items-center justify-center p-4">
        <Card className="text-center p-8">
          <p className="text-secondary-400 mb-4">Loading results...</p>
        </Card>
      </div>
    );
  }

  const isPassed = result.isPassed || result.percentage >= (result.quiz?.passingScore || 60);

  return (
    <div className="min-h-screen bg-secondary-900 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-primary-400 hover:text-primary-300 mb-8 transition-colors"
        >
          <MdArrowBack /> Back
        </button>

        {/* Result Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="p-8 text-center mb-8">
            {/* Result Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="flex justify-center mb-6"
            >
              <div
                className={`w-24 h-24 rounded-full flex items-center justify-center ${
                  isPassed
                    ? 'bg-success-900/20 border-2 border-success-500'
                    : 'bg-error-900/20 border-2 border-error-500'
                }`}
              >
                {isPassed ? (
                  <MdCheckCircle className="w-12 h-12 text-success-500" />
                ) : (
                  <MdCancel className="w-12 h-12 text-error-500" />
                )}
              </div>
            </motion.div>

            {/* Status */}
            <h1
              className={`text-3xl font-bold mb-2 ${
                isPassed ? 'text-success-400' : 'text-error-400'
              }`}
            >
              {isPassed ? 'Congratulations!' : 'Need Improvement'}
            </h1>
            <p className="text-secondary-400 mb-8">
              {isPassed
                ? 'You passed the quiz successfully!'
                : 'You did not pass this time. Try again!'}
            </p>

            {/* Score Display */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-secondary-700/50 rounded-lg mb-8">
              <div>
                <p className="text-secondary-400 text-sm mb-1">Your Score</p>
                <p className="text-3xl font-bold text-white">
                  {result.earnedMarks}/{result.totalMarks}
                </p>
              </div>
              <div>
                <p className="text-secondary-400 text-sm mb-1">Percentage</p>
                <p className="text-3xl font-bold text-primary-400">
                  {result.percentage}%
                </p>
              </div>
              <div>
                <p className="text-secondary-400 text-sm mb-1">Passing Score</p>
                <p className="text-3xl font-bold text-secondary-300">
                  {result.quiz?.passingScore || 60}%
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <ProgressBar
              progress={result.percentage}
              color={isPassed ? 'success' : 'error'}
              showLabel={false}
            />
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4 mb-8"
        >
          <Button
            variant="secondary"
            className="flex-1 flex items-center justify-center gap-2"
          >
            <MdDownload /> Download Certificate
          </Button>
          {!isPassed && (
            <Button className="flex-1 flex items-center justify-center gap-2">
              <MdRefresh /> Retake Quiz
            </Button>
          )}
        </motion.div>

        {/* Answer Review */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="p-6">
            <h2 className="text-xl font-bold text-white mb-6">Answer Review</h2>

            <div className="space-y-4">
              {result.answers?.map((answer, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-4 rounded-lg border ${
                    answer.isCorrect
                      ? 'bg-success-900/10 border-success-500/30'
                      : 'bg-error-900/10 border-error-500/30'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {answer.isCorrect ? (
                      <MdCheckCircle className="text-success-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <MdCancel className="text-error-500 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-white font-semibold mb-2">
                        Question {index + 1}
                      </p>
                      <p className="text-secondary-300 text-sm">
                        {answer.isCorrect ? 'Correct' : 'Incorrect'}
                      </p>
                    </div>
                    <span
                      className={`text-sm font-bold ${
                        answer.isCorrect
                          ? 'text-success-400'
                          : 'text-error-400'
                      }`}
                    >
                      +{answer.earnedMarks}/{answer.marks} pts
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default QuizResult;