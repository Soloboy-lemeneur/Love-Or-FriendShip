/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface KittenCompanionProps {
  state: 'walk-in' | 'watching' | 'covering-eyes' | 'welcome' | 'happy' | 'idle';
  inputTextLength?: number; // to steer pupil movement
  bubbleMessage?: string;
}

export default function KittenCompanion({
  state,
  inputTextLength = 0,
  bubbleMessage,
}: KittenCompanionProps) {
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });

  // Dynamically steer the eyes based on characters typed
  useEffect(() => {
    if (state === 'watching') {
      const maxChar = 25;
      const progress = Math.min(inputTextLength / maxChar, 1);
      // Pupils move from left (-3px) to right (+3px), and slightly down as if looking at input
      const x = -3 + progress * 6;
      const y = 2.5;
      setPupilOffset({ x, y });
    } else if (state === 'happy' || state === 'welcome') {
      setPupilOffset({ x: 0, y: -0.5 });
    } else {
      setPupilOffset({ x: 0, y: 0 });
    }
  }, [inputTextLength, state]);

  // Determine paw position based on "covering-eyes" state
  const leftPawY = state === 'covering-eyes' ? -24 : 0;
  const rightPawY = state === 'covering-eyes' ? -24 : 0;
  const leftPawX = state === 'covering-eyes' ? 12 : 0;
  const rightPawX = state === 'covering-eyes' ? -12 : 0;

  return (
    <div className="relative flex flex-col items-center justify-center select-none py-1">
      {/* Dynamic speech bubble from the kitten */}
      {bubbleMessage && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="absolute -top-16 bg-white text-slate-800 text-xs font-medium px-3 py-2 rounded-xl shadow-lg border border-pink-100 max-w-[200px] text-center z-25"
        >
          {bubbleMessage}
          <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-pink-100 rotate-45"></div>
        </motion.div>
      )}

      {/* Main Kitten Container */}
      <div className="w-24 h-24 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full overflow-visible drop-shadow-md"
        >
          {/* DEFINITIONS FOR GRADIENTS AND FILTERS */}
          <defs>
            <linearGradient id="kittyBody" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF3E0" /> {/* Soft cream orange */}
              <stop offset="100%" stopColor="#FFE0B2" />
            </linearGradient>
            <linearGradient id="kittyCheeks" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF8A80" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FF5252" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* TAIL */}
          <motion.path
            d="M 60 70 C 65 65, 75 60, 72 50 C 70 45, 66 48, 64 53 C 62 58, 58 65, 58 68"
            fill="none"
            stroke="#FFA726"
            strokeWidth="5"
            strokeLinecap="round"
            animate={{
              rotate: state === 'happy' || state === 'welcome' ? [0, 15, -15, 0] : [0, 3, -3, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: state === 'happy' || state === 'welcome' ? 0.6 : 2.5,
              ease: "easeInOut"
            }}
            style={{ transformOrigin: '60px 70px' }}
          />

          {/* BODY */}
          <ellipse cx="50" cy="72" rx="20" ry="16" fill="url(#kittyBody)" />
          {/* Back feet stripes */}
          <path d="M 33 80 Q 36 84 40 82" stroke="#FFA726" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 67 80 Q 64 84 60 82" stroke="#FFA726" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* HEAD WITH EARS */}
          <g>
            {/* LEFT EAR */}
            <path
              d="M 32 46 L 22 22 L 42 35 Z"
              fill="#FFA726"
              stroke="#E65100"
              strokeWidth="1"
            />
            <path d="M 31 43 L 25 25 L 38 34 Z" fill="#FF8A80" /> {/* Pink inside ear */}

            {/* RIGHT EAR */}
            <path
              d="M 68 46 L 78 22 L 58 35 Z"
              fill="#FFA726"
              stroke="#E65100"
              strokeWidth="1"
            />
            <path d="M 69 43 L 75 25 L 62 34 Z" fill="#FF8A80" />

            {/* MAIN FACE CIRCLE */}
            <circle cx="50" cy="48" r="22" fill="url(#kittyBody)" stroke="#FFA726" strokeWidth="1" />

            {/* FOREHEAD STRIPES */}
            <path d="M 50 28 L 50 34" stroke="#FFA726" strokeWidth="2" strokeLinecap="round" />
            <path d="M 46 29 L 47 33" stroke="#FFA726" strokeWidth="2" strokeLinecap="round" />
            <path d="M 54 29 L 53 33" stroke="#FFA726" strokeWidth="2" strokeLinecap="round" />

            {/* ROSY CHEEKS */}
            <circle cx="34" cy="53" r="4" fill="url(#kittyCheeks)" />
            <circle cx="66" cy="53" r="4" fill="url(#kittyCheeks)" />

            {/* EYES */}
            {state === 'covering-eyes' ? (
              // Hide actual eye dots and draw closed happy line eyes underneath paws
              <>
                <path d="M 33 46 Q 37 49 41 46" fill="none" stroke="#6D4C41" strokeWidth="2" strokeLinecap="round" />
                <path d="M 59 46 Q 63 49 67 46" fill="none" stroke="#6D4C41" strokeWidth="2" strokeLinecap="round" />
              </>
            ) : (
              <>
                {/* Left Eye Sclera */}
                <ellipse cx="37" cy="46" rx="3.5" ry="3.5" fill="#FFFFFF" />
                {/* Right Eye Sclera */}
                <ellipse cx="63" cy="46" rx="3.5" ry="3.5" fill="#FFFFFF" />

                {/* Left Pupil */}
                <motion.circle
                  cx="37"
                  cy="46"
                  r="2"
                  fill="#3E2723"
                  animate={{
                    x: pupilOffset.x,
                    y: pupilOffset.y,
                  }}
                  transition={{ type: 'spring', damping: 15 }}
                />
                {/* Left pupil catchlight */}
                <circle cx="36" cy="45" r="0.6" fill="#FFFFFF" />

                {/* Right Pupil */}
                <motion.circle
                  cx="63"
                  cy="46"
                  r="2"
                  fill="#3E2723"
                  animate={{
                    x: pupilOffset.x,
                    y: pupilOffset.y,
                  }}
                  transition={{ type: 'spring', damping: 15 }}
                />
                {/* Right pupil catchlight */}
                <circle cx="62" cy="45" r="0.6" fill="#FFFFFF" />
              </>
            )}

            {/* HAPPY SNOUT & NOSE */}
            {/* Tiny pink nose */}
            <polygon points="48,51 52,51 50,53" fill="#FF5252" />
            {/* Smiling lips - Always smiling! */}
            <path
              d="M 46 54 Q 48 57 50 54 Q 52 57 54 54"
              fill="none"
              stroke="#5D4037"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* WHISKERS */}
            {/* Left */}
            <path d="M 26 51 L 18 50" stroke="#E65100" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 26 54 L 16 55" stroke="#E65100" strokeWidth="1.5" strokeLinecap="round" />
            {/* Right */}
            <path d="M 74 51 L 82 50" stroke="#E65100" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 74 54 L 84 55" stroke="#E65100" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* FRONT PAWS - Animating to cover eyes if focused on password */}
          {/* LEFT PAW */}
          <motion.g
            animate={{
              y: leftPawY,
              x: leftPawX,
              rotate: state === 'welcome' ? [0, 20, -10, 20, 0] : 0,
            }}
            transition={{
              type: 'spring',
              stiffness: state === 'welcome' ? 120 : 180,
              damping: 12,
              repeat: state === 'welcome' ? Infinity : 0,
              repeatDelay: 2,
            }}
            style={{ transformOrigin: '38px 74px' }}
          >
            <circle cx="38" cy="74" r="5" fill="#FFFFFF" stroke="#FFA726" strokeWidth="1.5" />
            <path d="M 36 71 L 36 75" stroke="#FFA726" strokeWidth="1" />
            <path d="M 39 71 L 39 75" stroke="#FFA726" strokeWidth="1" />
          </motion.g>

          {/* RIGHT PAW */}
          <motion.g
            animate={{
              y: rightPawY,
              x: rightPawX,
              rotate: state === 'happy' ? [0, -10, 10, -10, 0] : 0,
            }}
            transition={{
              type: 'spring',
              stiffness: 180,
              damping: 12,
              repeat: state === 'happy' ? Infinity : 0,
              repeatDelay: 1.5,
            }}
            style={{ transformOrigin: '62px 74px' }}
          >
            <circle cx="62" cy="74" r="5" fill="#FFFFFF" stroke="#FFA726" strokeWidth="1.5" />
            <path d="M 60 71 L 60 75" stroke="#FFA726" strokeWidth="1" />
            <path d="M 63 71 L 63 75" stroke="#FFA726" strokeWidth="1" />
          </motion.g>
        </svg>
      </div>
    </div>
  );
}
