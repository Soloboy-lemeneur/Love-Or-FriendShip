/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export interface AvatarConfig {
  isCustom: boolean;
  skin: string;
  hairStyle: string;
  hairColor: string;
  eyes: string;
  top: string;
  topColor: string;
  bottom: string;
  bottomColor: string;
  shoes: string;
  shoesColor: string;
  accessory: string;
  bgColor: string;
}

interface AvatarRendererProps {
  avatarString: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  mode?: 'head' | 'full';
  className?: string;
}

export default function AvatarRenderer({
  avatarString,
  size = 'md',
  mode = 'head',
  className = '',
}: AvatarRendererProps) {
  // If the avatar is not a custom config JSON string, render it as a standard text/emoji or image URL
  if (!avatarString || !avatarString.startsWith('{')) {
    const isImage = avatarString && (
      avatarString.startsWith('http://') || 
      avatarString.startsWith('https://') || 
      avatarString.startsWith('/') || 
      avatarString.startsWith('data:image/') ||
      avatarString.includes('.')
    );

    const sizeClasses = {
      xs: 'w-6 h-6',
      sm: 'w-8 h-8',
      md: 'w-10 h-10',
      lg: 'w-14 h-14',
      xl: 'w-24 h-24',
    };

    if (isImage) {
      return (
        <div
          className={`rounded-2xl overflow-hidden shrink-0 flex items-center justify-center border border-slate-200/50 dark:border-zinc-700/50 bg-slate-100 dark:bg-zinc-800 ${sizeClasses[size]} ${className}`}
        >
          <img
            src={avatarString}
            alt="Avatar"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      );
    }

    const textSizes = {
      xs: 'text-sm w-6 h-6',
      sm: 'text-base w-8 h-8',
      md: 'text-xl w-10 h-10',
      lg: 'text-3xl w-14 h-14',
      xl: 'text-5xl w-24 h-24',
    };

    return (
      <div
        className={`flex items-center justify-center rounded-xl font-bold shrink-0 bg-slate-100 dark:bg-zinc-800 border border-slate-200/50 dark:border-zinc-700/50 ${textSizes[size]} ${className}`}
      >
        {avatarString || '🐱'}
      </div>
    );
  }

  let config: AvatarConfig;
  try {
    config = JSON.parse(avatarString);
  } catch (e) {
    // Fallback if parsing fails
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-slate-100 font-bold shrink-0 w-10 h-10 text-xl ${className}`}
      >
        👤
      </div>
    );
  }

  const {
    skin = '#FFDBAC',
    hairStyle = 'none',
    hairColor = '#000000',
    eyes = 'classic',
    top = 'hoodie',
    topColor = '#FF007A',
    bottom = 'baggy-jeans',
    bottomColor = '#00DBE9',
    shoes = 'sneakers',
    shoesColor = '#FFFFFF',
    accessory = 'none',
    bgColor = 'bg-gradient-to-br from-indigo-500 to-purple-600',
  } = config;

  // Determine width and height classes based on size
  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-24 h-24',
  };

  // Adjust SVG viewBox based on render mode:
  // Head-only view focuses on the head (x: 15, y: 5, width: 70, height: 75)
  // Full-body view shows everything (x: 5, y: 5, width: 90, height: 175)
  const viewBox = mode === 'head' ? '15 5 70 70' : '5 5 90 175';

  return (
    <div
      className={`rounded-2xl overflow-hidden shrink-0 flex items-center justify-center transition-all ${bgColor} ${sizeMap[size]} ${className}`}
      style={{ boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.15)' }}
    >
      <svg
        viewBox={viewBox}
        className="w-full h-full select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="glow-rose" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* --- BACKROUND OR LAYER 0: Back-hanging accessories --- */}
        {accessory === 'sword' && (
          <g>
            <line
              x1="12"
              y1="40"
              x2="35"
              y2="85"
              stroke="#E5E7EB"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1="8"
              y1="32"
              x2="14"
              y2="44"
              stroke="#FF007A"
              strokeWidth="5"
              strokeLinecap="round"
              filter="url(#glow-rose)"
            />
          </g>
        )}

        {/* --- LAYER 1: Legs & Bottoms (only if full body) --- */}
        {mode === 'full' && (
          <g id="bottoms-layer">
            {/* Skin showing under skirt */}
            {bottom === 'skirt' && (
              <g>
                <rect x="27" y="130" width="14" height="28" fill={skin} />
                <rect x="59" y="130" width="14" height="28" fill={skin} />
              </g>
            )}

            {/* Pants/Skirt shapes */}
            {bottom === 'baggy-jeans' && (
              <path
                d="M20 110 L80 110 L83 158 L52 158 L52 125 L48 125 L48 158 L17 158 Z"
                fill={bottomColor}
              />
            )}

            {bottom === 'cargo-pants' && (
              <g>
                <path
                  d="M22 110 L78 110 L81 158 L52 158 L52 125 L48 125 L48 158 L19 158 Z"
                  fill={bottomColor}
                />
                {/* Cargo side pockets */}
                <rect x="20" y="122" width="8" height="12" rx="2" fill="#000" opacity="0.25" />
                <rect x="72" y="122" width="8" height="12" rx="2" fill="#000" opacity="0.25" />
                <path d="M20 134 Q15 142 22 147" stroke="#FF007A" strokeWidth="1.5" fill="none" />
              </g>
            )}

            {bottom === 'tech-joggers' && (
              <g>
                <path
                  d="M23 110 L77 110 L78 158 L52 158 L52 128 L48 128 L48 158 L22 158 Z"
                  fill={bottomColor}
                />
                <line
                  x1="26"
                  y1="115"
                  x2="26"
                  y2="152"
                  stroke="#00DBE9"
                  strokeWidth="2"
                  filter="url(#glow-cyan)"
                />
                <line
                  x1="74"
                  y1="115"
                  x2="74"
                  y2="152"
                  stroke="#00DBE9"
                  strokeWidth="2"
                  filter="url(#glow-cyan)"
                />
              </g>
            )}

            {bottom === 'skirt' && (
              <g>
                <path d="M25 110 L75 110 L82 135 L18 135 Z" fill={bottomColor} />
                <line x1="35" y1="110" x2="31" y2="135" stroke="#000" strokeWidth="1.5" opacity="0.3" />
                <line x1="50" y1="110" x2="50" y2="135" stroke="#000" strokeWidth="1.5" opacity="0.3" />
                <line x1="65" y1="110" x2="69" y2="135" stroke="#000" strokeWidth="1.5" opacity="0.3" />
              </g>
            )}
          </g>
        )}

        {/* --- LAYER 2: Shoes (only if full body) --- */}
        {mode === 'full' && (
          <g id="shoes-layer">
            {shoes === 'sneakers' && (
              <g>
                <path d="M14 158 L32 158 L34 172 L12 172 Z" fill={shoesColor} />
                <path d="M68 158 L86 158 L88 172 L66 172 Z" fill={shoesColor} />
                <rect
                  x="12"
                  y="169"
                  width="22"
                  height="3"
                  rx="1"
                  fill="#FF007A"
                  filter="url(#glow-rose)"
                />
                <rect
                  x="66"
                  y="169"
                  width="22"
                  height="3"
                  rx="1"
                  fill="#FF007A"
                  filter="url(#glow-rose)"
                />
              </g>
            )}

            {shoes === 'boots' && (
              <g>
                <rect x="13" y="148" width="19" height="24" rx="3" fill={shoesColor} />
                <rect x="68" y="148" width="19" height="24" rx="3" fill={shoesColor} />
                <rect x="15" y="156" width="15" height="3" fill="#E5E7EB" />
                <rect x="70" y="156" width="15" height="3" fill="#E5E7EB" />
              </g>
            )}

            {shoes === 'sandals' && (
              <g>
                <path d="M14 158 L32 158 L32 170 L14 170 Z" fill={shoesColor} />
                <path d="M68 158 L86 158 L86 170 L68 170 Z" fill={shoesColor} />
                <rect x="16" y="160" width="14" height="4" fill="#111" />
                <rect x="70" y="160" width="14" height="4" fill="#111" />
              </g>
            )}
          </g>
        )}

        {/* --- LAYER 3: Body / Tops --- */}
        <g id="body-layer">
          {top === 'hoodie' && (
            <g>
              <path
                d="M24 60 C35 53, 65 53, 76 60 L80 110 L20 110 Z"
                fill={topColor}
              />
              {/* Draw pocket and laces */}
              <path d="M34 88 L66 88 L60 106 L40 106 Z" fill="#111" opacity="0.2" />
              <circle cx="45" cy="65" r="2.5" fill="#fff" />
              <line x1="45" y1="65" x2="45" y2="78" stroke="#fff" strokeWidth="1.5" />
              <circle cx="55" cy="65" r="2.5" fill="#fff" />
              <line x1="55" y1="65" x2="55" y2="78" stroke="#fff" strokeWidth="1.5" />
            </g>
          )}

          {top === 'hype-hoodie' && (
            <g id="hype-hoodie">
              {/* Outer jacket base */}
              <path
                d="M 20 62 C 30 58, 70 58, 80 62 L 84 110 L 16 110 Z"
                fill={topColor}
              />
              {/* Crimson red inner hood cowl */}
              <path
                d="M 31 58 C 31 49, 69 49, 69 58 C 69 71, 31 71, 31 58 Z"
                fill="#800c22"
              />
              {/* Inner hood shadow */}
              <path
                d="M 35 58 C 35 52, 65 52, 65 58 C 65 65, 35 65, 35 58 Z"
                fill="#3d030e"
              />
              {/* Shoulder folds & seams */}
              <path d="M 25 64 L 30 110" stroke="#111827" strokeWidth="1.5" opacity="0.25" strokeLinecap="round" />
              <path d="M 75 64 L 70 110" stroke="#111827" strokeWidth="1.5" opacity="0.25" strokeLinecap="round" />
              {/* Red hood cowl border */}
              <path
                d="M 31 58 Q 50 82 69 58"
                fill="none"
                stroke="#800c22"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Drawstrings */}
              <path d="M 42 66 Q 40 85 43 95" fill="none" stroke="#4a0410" strokeWidth="2" strokeLinecap="round" />
              <path d="M 58 66 Q 60 85 57 95" fill="none" stroke="#4a0410" strokeWidth="2" strokeLinecap="round" />
              <circle cx="43" cy="95" r="1.8" fill="#800c22" />
              <circle cx="57" cy="95" r="1.8" fill="#800c22" />
            </g>
          )}

          {top === 'leather-jacket' && (
            <g>
              <path
                d="M24 60 C35 53, 65 53, 76 60 L80 110 L20 110 Z"
                fill={topColor}
              />
              {/* Inner shirt */}
              <path d="M42 60 L58 60 L50 78 Z" fill="#111" />
              {/* Flaps */}
              <path d="M24 60 L40 82 L32 84 Z" fill="#0d0a14" />
              <path d="M76 60 L60 82 L68 84 Z" fill="#0d0a14" />
              <line
                x1="50"
                y1="78"
                x2="50"
                y2="110"
                stroke="#E5E7EB"
                strokeWidth="1.5"
                strokeDasharray="3,1.5"
              />
            </g>
          )}

          {top === 'street-tshirt' && (
            <g>
              <path d="M25 60 L75 60 L78 102 L22 102 Z" fill={topColor} />
              {/* Sleeves */}
              <path d="M25 60 L18 80 L25 82 Z" fill={topColor} opacity="0.85" />
              <path d="M75 60 L82 80 L75 82 Z" fill={topColor} opacity="0.85" />
              {/* Cyber graffiti element */}
              <circle
                cx="50"
                cy="80"
                r="10"
                fill="none"
                stroke="#FF007A"
                strokeWidth="2.5"
                filter="url(#glow-rose)"
              />
              <path d="M44 80 L56 80" stroke="#00DBE9" strokeWidth="2.5" />
            </g>
          )}

          {top === 'cyber-armor' && (
            <g>
              <path d="M23 60 L77 60 L81 110 L19 110 Z" fill="#1f1a30" />
              <path
                d="M32 68 L68 68 L64 96 L36 96 Z"
                fill="#0d0a14"
                stroke="#FF007A"
                strokeWidth="1.5"
                filter="url(#glow-rose)"
              />
              <circle cx="50" cy="82" r="6" fill="#00DBE9" filter="url(#glow-cyan)" />
              <line x1="28" y1="88" x2="38" y2="88" stroke="#00DBE9" strokeWidth="2" />
              <line x1="72" y1="88" x2="62" y2="88" stroke="#00DBE9" strokeWidth="2" />
            </g>
          )}

          {top === 'crop-top' && (
            <g>
              <path d="M26 60 L74 60 L72 88 L28 88 Z" fill={topColor} />
              {/* Exposed tummy skin if full body */}
              {mode === 'full' && (
                <g>
                  <rect x="28" y="88" width="44" height="22" fill={skin} />
                  <circle cx="50" cy="100" r="1.5" fill="#000" opacity="0.2" />
                </g>
              )}
            </g>
          )}

          {/* Neck base with 3D drop shadow */}
          <g>
            <rect x="44" y="52" width="12" height="12" fill={skin} />
            <path d="M44 52 L56 52 L50 58 Z" fill="#000000" opacity="0.18" />
          </g>
        </g>

        {/* --- LAYER 4: Head & Face --- */}
        <g id="head-layer">
          {/* Detailed rounded ears with inner folds */}
          <g id="ears">
            {/* Left Ear */}
            <path d="M 30 28 C 24 28 24 40 30 40" fill={skin} stroke="#000000" strokeWidth="0.8" strokeOpacity="0.1" />
            <path d="M 30 31 C 26 31 26 37 30 37" fill="#000" opacity="0.12" />
            {/* Right Ear */}
            <path d="M 70 28 C 76 28 76 40 70 40" fill={skin} stroke="#000000" strokeWidth="0.8" strokeOpacity="0.1" />
            <path d="M 70 31 C 74 31 74 37 70 37" fill="#000" opacity="0.12" />
          </g>

          <rect x="30" y="16" width="40" height="40" rx="15" fill={skin} />

          {/* Beautifully curved eyebrows */}
          <path d="M 34 27 Q 41 24 47 27" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.75" />
          <path d="M 53 27 Q 59 24 66 27" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.75" />

          {/* Detailed shaded nose tip */}
          <g id="nose-group">
            <path d="M 46 41 Q 50 44 54 41" fill="none" stroke="#000000" strokeWidth="1.2" strokeLinecap="round" opacity="0.18" />
            <path d="M 48 40 L 52 40 L 50 35 Z" fill="#000000" opacity="0.1" />
          </g>

          {/* Eyes styles */}
          {eyes === 'classic' && (
            <g id="classic-expressive-eyes">
              {/* Left Eye */}
              <ellipse cx="42" cy="34" rx="5" ry="4" fill="#ffffff" stroke="#1e293b" strokeWidth="1" />
              <ellipse cx="42.5" cy="34" rx="3.5" ry="3.5" fill="#2563eb" /> {/* Dark blue iris */}
              <circle cx="42.5" cy="34" r="1.8" fill="#0f172a" /> {/* Pupil */}
              <circle cx="41.2" cy="32.5" r="1" fill="#ffffff" /> {/* Highlight 1 */}
              <circle cx="43.8" cy="35.5" r="0.5" fill="#ffffff" /> {/* Highlight 2 */}

              {/* Right Eye */}
              <ellipse cx="58" cy="34" rx="5" ry="4" fill="#ffffff" stroke="#1e293b" strokeWidth="1" />
              <ellipse cx="57.5" cy="34" rx="3.5" ry="3.5" fill="#2563eb" /> {/* Dark blue iris */}
              <circle cx="57.5" cy="34" r="1.8" fill="#0f172a" /> {/* Pupil */}
              <circle cx="56.2" cy="32.5" r="1" fill="#ffffff" /> {/* Highlight 1 */}
              <circle cx="58.8" cy="35.5" r="0.5" fill="#ffffff" /> {/* Highlight 2 */}
            </g>
          )}

          {eyes === 'cool' && (
            <g>
              <rect
                x="35"
                y="29"
                width="30"
                height="10"
                rx="3.5"
                fill="#111"
                stroke="#00DBE9"
                strokeWidth="1.5"
                filter="url(#glow-cyan)"
              />
              <line x1="38" y1="31" x2="45" y2="37" stroke="#ffffff" strokeWidth="1" opacity="0.4" />
              <line x1="50" y1="31" x2="57" y2="37" stroke="#ffffff" strokeWidth="1" opacity="0.4" />
            </g>
          )}

          {eyes === 'wink' && (
            <g id="wink-expressive-eyes">
              {/* Left Eye - Winking */}
              <path
                d="M37 34 Q42 30 47 34"
                stroke="#1e293b"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M36 33 L38 35"
                stroke="#1e293b"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M48 33 L46 35"
                stroke="#1e293b"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Right Eye - Expressive */}
              <ellipse cx="58" cy="34" rx="5" ry="4" fill="#ffffff" stroke="#1e293b" strokeWidth="1" />
              <ellipse cx="57.5" cy="34" rx="3.5" ry="3.5" fill="#2563eb" />
              <circle cx="57.5" cy="34" r="1.8" fill="#0f172a" />
              <circle cx="56.2" cy="32.5" r="1" fill="#ffffff" />
              <circle cx="58.8" cy="35.5" r="0.5" fill="#ffffff" />
            </g>
          )}

          {eyes === 'laser' && (
            <g>
              <circle cx="42" cy="34" r="3.5" fill="#FF007A" filter="url(#glow-rose)" />
              <circle cx="58" cy="34" r="3.5" fill="#00DBE9" filter="url(#glow-cyan)" />
              <line x1="42" y1="34" x2="30" y2="50" stroke="#FF007A" strokeWidth="1.5" opacity="0.8" filter="url(#glow-rose)" />
              <line x1="58" y1="34" x2="70" y2="50" stroke="#00DBE9" strokeWidth="1.5" opacity="0.8" filter="url(#glow-cyan)" />
            </g>
          )}

          {eyes === 'glasses' && (
            <g>
              <circle
                cx="42"
                cy="34"
                r="6.5"
                fill="#111"
                fillOpacity="0.8"
                stroke="#FBBF24"
                strokeWidth="2"
              />
              <circle
                cx="58"
                cy="34"
                r="6.5"
                fill="#111"
                fillOpacity="0.8"
                stroke="#FBBF24"
                strokeWidth="2"
              />
              <line x1="48.5" y1="34" x2="51.5" y2="34" stroke="#FBBF24" strokeWidth="2" />
              <path d="M 38 31 L 43 37" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
              <path d="M 54 31 L 59 37" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
            </g>
          )}

          {/* Mouth (smiling always) */}
          <path
            d="M45 45 Q50 49 55 45"
            stroke="#000"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            opacity="0.65"
          />
        </g>

        {/* --- LAYER 5: Hair Styles --- */}
        <g id="hair-layer">
          {hairStyle === 'side-part-sweep' && (
            <g id="hair-part-sweep">
              {/* Outer bulk / Back hair shadow */}
              <path
                d="M 22 36 Q 16 20 28 14 Q 38 6 58 8 Q 72 10 76 22 Q 78 30 74 38 L 72 32 Q 71 18 58 16 Q 44 14 32 26 Z"
                fill="#0c111d"
              />
              {/* Main front sweeping hair volume */}
              <path
                d="M 21 32 C 15 14 36 2 54 6 C 68 9 78 18 73 34 C 71 20 62 16 52 16 C 36 16 26 26 21 32 Z"
                fill={hairColor}
              />
              {/* Highlights for 3D depth */}
              <path
                d="M 28 16 Q 38 8 48 10 Q 56 12 44 14 Q 34 12 28 16 Z"
                fill="#ffffff"
                opacity="0.18"
              />
              <path
                d="M 52 10 Q 58 8 64 12 Q 58 14 52 12 Z"
                fill="#ffffff"
                opacity="0.12"
              />
              {/* Extra spike/strand on top-right */}
              <path
                d="M 66 12 Q 73 14 75 22 Q 71 18 66 12 Z"
                fill={hairColor}
              />
            </g>
          )}

          {hairStyle === 'anime' && (
            <g id="anime-hair">
              <path
                d="M25 25 Q30 3 45 13 Q55 2 65 13 Q75 8 70 28 Q65 28 65 23 L62 25 L50 18 L38 25 Z"
                fill={hairColor}
              />
              <path
                d="M 33 13 Q 40 6 45 10 Q 50 5 56 10"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.2"
              />
            </g>
          )}

          {hairStyle === 'afro' && (
            <g fill={hairColor}>
              <circle cx="32" cy="22" r="12" />
              <circle cx="68" cy="22" r="12" />
              <circle cx="50" cy="12" r="16" />
              <circle cx="40" cy="16" r="14" />
              <circle cx="60" cy="16" r="14" />
              {/* Soft highlights for dimension */}
              <circle cx="50" cy="9" r="6" fill="#ffffff" opacity="0.1" />
              <circle cx="38" cy="12" r="5" fill="#ffffff" opacity="0.1" />
              <circle cx="62" cy="12" r="5" fill="#ffffff" opacity="0.1" />
            </g>
          )}

          {hairStyle === 'curly' && (
            <g fill={hairColor}>
              <circle cx="34" cy="22" r="8" />
              <circle cx="43" cy="17" r="9" />
              <circle cx="57" cy="17" r="9" />
              <circle cx="66" cy="22" r="8" />
              <circle cx="50" cy="15" r="9" />
              {/* Highlights */}
              <circle cx="34" cy="20" r="3" fill="#ffffff" opacity="0.12" />
              <circle cx="43" cy="15" r="4" fill="#ffffff" opacity="0.12" />
              <circle cx="57" cy="15" r="4" fill="#ffffff" opacity="0.12" />
              <circle cx="50" cy="13" r="4" fill="#ffffff" opacity="0.12" />
            </g>
          )}

          {hairStyle === 'cap' && (
            <g>
              {/* Hat base */}
              <path d="M26 26 Q50 6 74 26 Z" fill="#1e293b" />
              {/* Visor turned sideways */}
              <rect
                x="20"
                y="20"
                width="40"
                height="6"
                rx="2"
                fill={hairColor}
                transform="rotate(-15, 40, 23)"
              />
              <path d="M 26 26 Q 50 10 74 26" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.15" />
            </g>
          )}

          {hairStyle === 'long' && (
            <g id="long-hair">
              <path
                d="M26 25 Q50 8 74 25 L75 52 Q70 47 67 42 L67 25 Q50 18 33 25 L33 42 Q30 47 25 52 Z"
                fill={hairColor}
              />
              <path
                d="M 32 23 C 40 18 60 18 68 23"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                opacity="0.15"
              />
            </g>
          )}
        </g>

        {/* --- LAYER 6: Accessories / Eyewear / Neckwear / Headsets --- */}
        <g id="accessories-layer">
          {accessory === 'gaming-headset' && (
            <g>
              <path
                d="M26 27 Q50 6 74 27"
                stroke="#00DBE9"
                strokeWidth="4"
                fill="none"
                filter="url(#glow-cyan)"
              />
              <rect
                x="23"
                y="24"
                width="8"
                height="15"
                rx="3.5"
                fill="#00DBE9"
                filter="url(#glow-cyan)"
              />
              <rect
                x="69"
                y="24"
                width="8"
                height="15"
                rx="3.5"
                fill="#00DBE9"
                filter="url(#glow-cyan)"
              />
            </g>
          )}

          {accessory === 'led-mask' && (
            <g>
              <path
                d="M37 39 L63 39 L59 52 L41 52 Z"
                fill="#111"
                stroke="#FF007A"
                strokeWidth="1.5"
                filter="url(#glow-rose)"
              />
              <path
                d="M45 45 Q50 49 55 45"
                stroke="#00DBE9"
                strokeWidth="2"
                fill="none"
                filter="url(#glow-cyan)"
              />
            </g>
          )}

          {accessory === 'chain' && (
            <g>
              <path d="M36 62 Q50 72 64 62" stroke="#FBBF24" strokeWidth="2.5" fill="none" />
              <rect
                x="47.5"
                y="67"
                width="5"
                height="5"
                rx="1"
                fill="#FF007A"
                filter="url(#glow-rose)"
              />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
