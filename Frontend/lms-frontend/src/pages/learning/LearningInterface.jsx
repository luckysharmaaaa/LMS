/**
 * Learning Interface
 * Main learning/course viewing interface
 * @component
 */

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MdArrowBack,
  MdCheckCircle,
  MdPlayArrow,
  MdChevronRight,
  MdChevronLeft,
  MdExpand,
  MdClose,
  MdNote
} from 'react-icons/md';
import Sidebar from '@/components/common/Sidebar';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import ProgressBar from '@/components/common/ProgressBar';
import VideoPlayer from '@/components/common/VideoPlayer';
import Skeleton from '@/components/common/Skeleton';
import { useNotification } from '@/hooks/useNotification';
import * as moduleService from '@/services/moduleService';
import * as lessonService from '@/services/lessonService';

const LearningInterface = () => {
  const { courseId, moduleId, lessonId } = useParams();
  const navigate = useNavigate();
  const { showSuccess } = useNotification();

  const [currentLesson, setCurrentLesson] = useState(null);
  const [module, setModule] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [notes, setNotes] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    fetchLessonData();
  }, [moduleId, lessonId]);

  const fetchLessonData = async () => {
    try {
      setLoading(true);

      // Fetch module
      const moduleData = await moduleService.getModuleById(moduleId);
      setModule(moduleData.data);

      // Fetch lessons
      const lessonsData = await lessonService.getLessonsByModule(moduleId);
      const lessonsArray = lessonsData.data || [];
      setLessons(lessonsArray);

      // Set current lesson
      if (lessonId) {
        const lesson = await lessonService.getLessonById(lessonId);
        setCurrentLesson(lesson.data);
        const index = lessonsArray.findIndex((l) => l._id === lessonId);
        setCurrentIndex(index >= 0 ? index : 0);
      } else if (lessonsArray.length > 0) {
        setCurrentLesson(lessonsArray[0]);
        setCurrentIndex(0);
      }
    } catch (error) {
      console.error('Error fetching lesson data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNextLesson = () => {
    if (currentIndex < lessons.length - 1) {
      const nextLesson = lessons[currentIndex + 1];
      setCurrentLesson(nextLesson);
      setCurrentIndex(currentIndex + 1);
      setIsCompleted(false);
      window.scrollTo(0, 0);
    }
  };

  const handlePreviousLesson = () => {
    if (currentIndex > 0) {
      const prevLesson = lessons[currentIndex - 1];
      setCurrentLesson(prevLesson);
      setCurrentIndex(currentIndex - 1);
      setIsCompleted(false);
      window.scrollTo(0, 0);
    }
  };

  const handleCompleteLesson = () => {
    setIsCompleted(true);
    showSuccess('Lesson marked as complete!');
  };

  const handleSaveNotes = () => {
    showSuccess('Notes saved successfully!');
  };

  if (loading) {
    return (
      <div className="flex h-screen bg-secondary-900">
        <div className="flex-1 p-6">
          <Skeleton variant="card" />
          <Skeleton variant="text" count={5} className="mt-6" />
        </div>
      </div>
    );
  }

  if (!currentLesson) {
    return (
      <div className="flex h-screen bg-secondary-900 items-center justify-center">
        <Card className="text-center p-8">
          <h1 className="text-2xl font-bold text-white mb-2">No lesson found</h1>
          <p className="text-secondary-400 mb-4">This lesson doesn't exist.</p>
          <Button onClick={() => navigate(`/course/${courseId}`)}>
            <MdArrowBack /> Back to Course
          </Button>
        </Card>
      </div>
    );
  }

  const contentArea = (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <div className="border-b border-secondary-700 p-4 flex items-center justify-between bg-secondary-800/50 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(`/course/${courseId}`)}
            className="p-2 hover:bg-secondary-700 rounded-lg transition-colors"
          >
            <MdArrowBack size={20} className="text-secondary-400" />
          </button>
          <div>
            <p className="text-xs text-secondary-500 uppercase">{module?.title}</p>
            <h1 className="text-white font-semibold">{currentLesson.title}</h1>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 hover:bg-secondary-700 rounded-lg transition-colors"
        >
          {isExpanded ? (
            <MdClose size={20} className="text-secondary-400" />
          ) : (
            <MdExpand size={20} className="text-secondary-400" />
          )}
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto p-6">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-secondary-400">
                Lesson {currentIndex + 1} of {lessons.length}
              </span>
              <span className="text-sm font-semibold text-primary-400">
                {Math.round(((currentIndex + 1) / lessons.length) * 100)}%
              </span>
            </div>
            <ProgressBar
              progress={((currentIndex + 1) / lessons.length) * 100}
              showLabel={false}
              size="sm"
            />
          </div>

          {/* Lesson Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Video */}
            {currentLesson.lessonType === 'video' && currentLesson.content?.videoUrl && (
              <VideoPlayer
                videoUrl={currentLesson.content.videoUrl}
                title={currentLesson.title}
              />
            )}

            {/* Article Content */}
            {currentLesson.lessonType === 'article' && (
              <Card>
                <div
                  className="prose prose-invert max-w-none"
                  dangerouslySetInnerHTML={{
                    __html: currentLesson.content?.text || ''
                  }}
                />
              </Card>
            )}

            {/* Description */}
            <Card>
              <h2 className="text-2xl font-bold text-white mb-4">About this lesson</h2>
              <p className="text-secondary-300 leading-relaxed mb-6">
                {currentLesson.description}
              </p>

              {/* Objectives */}
              {currentLesson.objectives && currentLesson.objectives.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    What you'll learn
                  </h3>
                  <ul className="space-y-2">
                    {currentLesson.objectives.map((objective, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-secondary-300"
                      >
                        <MdCheckCircle className="text-success-500 flex-shrink-0 mt-0.5" />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>

            {/* Attachments */}
            {currentLesson.attachments && currentLesson.attachments.length > 0 && (
              <Card>
                <h3 className="text-lg font-semibold text-white mb-4">
                  Attachments
                </h3>
                <div className="space-y-2">
                  {currentLesson.attachments.map((attachment, index) => (
                    <a
                      key={index}
                      href={attachment.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-secondary-700/50 hover:bg-secondary-700 rounded-lg transition-colors"
                    >
                      <MdNote className="text-primary-400" />
                      <span className="text-white flex-1">{attachment.name}</span>
                      <MdChevronRight className="text-secondary-500" />
                    </a>
                  ))}
                </div>
              </Card>
            )}

            {/* Navigation */}
            <div className="flex gap-4">
              <Button
                variant="secondary"
                disabled={currentIndex === 0}
                onClick={handlePreviousLesson}
                className="flex items-center gap-2"
              >
                <MdChevronLeft /> Previous
              </Button>

              {!isCompleted ? (
                <Button
                  onClick={handleCompleteLesson}
                  className="flex-1 flex items-center justify-center gap-2"
                >
                  <MdCheckCircle /> Mark as Complete
                </Button>
              ) : (
                <div className="flex-1 flex items-center justify-center bg-success-900/20 border border-success-500/30 rounded-lg">
                  <span className="text-success-400 font-semibold flex items-center gap-2">
                    <MdCheckCircle /> Completed
                  </span>
                </div>
              )}

              <Button
                variant="secondary"
                disabled={currentIndex === lessons.length - 1}
                onClick={handleNextLesson}
                className="flex items-center gap-2"
              >
                Next <MdChevronRight />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );

  const sidebarContent = (
    <div className="w-80 border-l border-secondary-700 bg-secondary-800 flex flex-col h-screen overflow-hidden">
      {/* Notes Section */}
      <div className="flex-1 flex flex-col p-4 border-b border-secondary-700">
        <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
          <MdNote /> Notes
        </h3>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add your notes here..."
          className="flex-1 bg-secondary-900 border border-secondary-600 rounded-lg p-3 text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
        />
        <Button
          size="sm"
          onClick={handleSaveNotes}
          className="mt-3 w-full"
        >
          Save Notes
        </Button>
      </div>

      {/* Lessons List */}
      <div className="flex-1 overflow-y-auto p-4">
        <h3 className="text-white font-semibold mb-3">Lessons</h3>
        <div className="space-y-2">
          {lessons.map((lesson, index) => (
            <button
              key={lesson._id}
              onClick={() => {
                setCurrentLesson(lesson);
                setCurrentIndex(index);
                setIsCompleted(false);
              }}
              className={`w-full text-left p-3 rounded-lg transition-all ${
                currentLesson._id === lesson._id
                  ? 'bg-primary-500 text-white'
                  : 'text-secondary-300 hover:bg-secondary-700'
              }`}
            >
              <div className="flex items-center gap-2">
                {index === currentIndex && <MdPlayArrow size={16} />}
                <span className="text-sm truncate">{lesson.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-secondary-900">
      {!isExpanded && sidebarContent}
      {contentArea}
    </div>
  );
};

export default LearningInterface;