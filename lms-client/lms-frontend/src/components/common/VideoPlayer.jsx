/**
 * Video Player Component
 * Simple video player wrapper
 * @component
 */

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  MdPlayArrow,
  MdPause,
  MdVolumeUp,
  MdFullscreen,
  MdSettings
} from 'react-icons/md';

const VideoPlayer = ({ videoUrl, thumbnail = null, title = 'Video' }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const formatTime = (time) => {
    if (!time) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full bg-black rounded-lg overflow-hidden">
      {/* Video Container */}
      <div className="relative bg-secondary-900 aspect-video flex items-center justify-center group">
        <video
          ref={videoRef}
          src={videoUrl}
          poster={thumbnail}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          className="w-full h-full"
        />

        {/* Play Button Overlay */}
        {!isPlaying && (
          <motion.button
            onClick={handlePlayPause}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1 }}
            className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center">
              <MdPlayArrow size={32} className="text-white ml-1" />
            </div>
          </motion.button>
        )}

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          {/* Progress Bar */}
          <div className="flex items-center gap-2 mb-3">
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={(e) => {
                if (videoRef.current) {
                  videoRef.current.currentTime = e.target.value;
                  setCurrentTime(e.target.value);
                }
              }}
              className="flex-1 h-1 bg-secondary-700 rounded-full cursor-pointer accent-primary-500"
            />
          </div>

          {/* Controls Bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={handlePlayPause}
                className="text-white hover:text-primary-400 transition-colors"
              >
                {isPlaying ? <MdPause size={24} /> : <MdPlayArrow size={24} />}
              </button>

              <span className="text-sm text-secondary-300">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button className="text-white hover:text-primary-400 transition-colors">
                <MdVolumeUp size={20} />
              </button>
              <button className="text-white hover:text-primary-400 transition-colors">
                <MdSettings size={20} />
              </button>
              <button
                onClick={() => videoRef.current?.requestFullscreen()}
                className="text-white hover:text-primary-400 transition-colors"
              >
                <MdFullscreen size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Title */}
      <div className="p-4">
        <h3 className="text-white font-semibold">{title}</h3>
      </div>
    </div>
  );
};

export default VideoPlayer;