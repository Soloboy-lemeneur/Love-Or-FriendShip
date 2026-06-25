/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, RefreshCw, Check, Undo, ArrowRight, Wand2, Upload, Trash2 } from 'lucide-react';
import AvatarRenderer, { AvatarConfig } from './AvatarRenderer';
import { ThemeType } from '../types';

interface AvatarBuilderProps {
  initialAvatarString?: string;
  onSave: (avatarString: string) => void;
  onCancel?: () => void;
  currentTheme?: ThemeType;
}

const SKIN_COLORS = [
  { name: 'Clair', value: '#FFDBAC' },
  { name: 'Caramel', value: '#C68642' },
  { name: 'Ébène', value: '#8D5524' },
  { name: 'Cyber Doré', value: '#F59E0B' },
  { name: 'Rose Cyber', value: '#FF007A' },
  { name: 'Cyan Cyber', value: '#00DBE9' },
];

const HAIR_STYLES = [
  { id: 'side-part-sweep', name: 'Mèche Modern Hype', preview: '💇‍♂️' },
  { id: 'none', name: 'Chauve', preview: '👤' },
  { id: 'anime', name: 'Coupe Manga', preview: '⚡' },
  { id: 'afro', name: 'Coupe Afro', preview: '☁️' },
  { id: 'curly', name: 'Bouclés Hype', preview: '🌀' },
  { id: 'cap', name: 'Casquette Street', preview: '🧢' },
  { id: 'long', name: 'Cheveux Longs', preview: '‍♀️' },
];

const HAIR_COLORS = [
  { name: 'Noir Onyx', value: '#111111' },
  { name: 'Bleu Ardoise Hype', value: '#2e3748' },
  { name: 'Blond Platine', value: '#E5E7EB' },
  { name: 'Cyber Rose', value: '#FF007A' },
  { name: 'Néon Cyan', value: '#00DBE9' },
  { name: 'Violet Électrique', value: '#8B5CF6' },
];

const EYE_STYLES = [
  { id: 'classic', name: 'Classique', preview: '👀' },
  { id: 'cool', name: 'Lunettes Cyber', preview: '🕶️' },
  { id: 'wink', name: 'Clin d\'œil', preview: '😉' },
  { id: 'laser', name: 'Yeux Laser', preview: '🔴' },
  { id: 'glasses', name: 'Lunettes de Soleil', preview: '👓' },
];

const TOP_STYLES = [
  { id: 'hype-hoodie', name: 'Hoodie Bi-Matière Hype', price: 'Tendance' },
  { id: 'hoodie', name: 'Hoodie Oversize', price: 'Gratuit' },
  { id: 'leather-jacket', name: 'Veste Cuir Cyber', price: 'Tendance' },
  { id: 'street-tshirt', name: 'T-Shirt Streetwear', price: 'New' },
  { id: 'cyber-armor', name: 'Armure Techno', price: 'Premium' },
  { id: 'crop-top', name: 'Crop-Top Chic', price: 'Luxe' },
];

const TOP_COLORS = [
  { name: 'Noir Furtif', value: '#111111' },
  { name: 'Blanc Pur', value: '#FFFFFF' },
  { name: 'Gris Hype Jacket', value: '#4b5563' },
  { name: 'Bordeaux Profond', value: '#800c22' },
  { name: 'Cyber Rose', value: '#FF007A' },
  { name: 'Néon Cyan', value: '#00DBE9' },
];

const BOTTOM_STYLES = [
  { id: 'baggy-jeans', name: 'Jean Baggy Hype', price: 'Street' },
  { id: 'cargo-pants', name: 'Cargo Multi-Poches', price: 'Combat' },
  { id: 'tech-joggers', name: 'Jogging Techwear', price: 'Néon' },
  { id: 'skirt', name: 'Jupe Plissée', price: 'Chic' },
];

const BOTTOM_COLORS = [
  { name: 'Bleu Denim', value: '#2563EB' },
  { name: 'Noir Techno', value: '#111111' },
  { name: 'Blanc Tech', value: '#E5E7EB' },
  { name: 'Rose Cyber', value: '#FF007A' },
];

const SHOES_STYLES = [
  { id: 'sneakers', name: 'Baskets Hype', price: 'Néon' },
  { id: 'boots', name: 'Bottines Militaires', price: 'Heavy' },
  { id: 'sandals', name: 'Claquettes Street', price: 'Chill' },
];

const SHOES_COLORS = [
  { name: 'Blanc Neige', value: '#FFFFFF' },
  { name: 'Noir Profond', value: '#111111' },
  { name: 'Rose Cyber', value: '#FF007A' },
  { name: 'Néon Cyan', value: '#00DBE9' },
];

const ACCESSORY_STYLES = [
  { id: 'none', name: 'Aucun', preview: '❌' },
  { id: 'gaming-headset', name: 'Casque Gamer', preview: '🎧' },
  { id: 'led-mask', name: 'Masque LED', preview: '🎭' },
  { id: 'sword', name: 'Sabre Katana', preview: '⚔️' },
  { id: 'chain', name: 'Chaîne d\'Or', preview: '🔗' },
];

const BACKGROUND_GRADIENTS = [
  { name: 'Cosmic Purple', value: 'bg-gradient-to-br from-indigo-500 to-purple-600' },
  { name: 'Sunset Pink', value: 'bg-gradient-to-br from-pink-500 to-rose-600' },
  { name: 'Cyber Orange', value: 'bg-gradient-to-br from-amber-500 to-orange-600' },
  { name: 'Acid Green', value: 'bg-gradient-to-br from-emerald-500 to-teal-600' },
  { name: 'Deep Water', value: 'bg-gradient-to-br from-cyan-500 to-blue-600' },
  { name: 'Techno Slate', value: 'bg-gradient-to-br from-slate-700 to-slate-900' },
];

const PRESETS = [
  {
    name: 'Hype Boy Modern 👦',
    config: {
      isCustom: true,
      skin: '#C68642',
      hairStyle: 'side-part-sweep',
      hairColor: '#2e3748',
      eyes: 'classic',
      top: 'hype-hoodie',
      topColor: '#4b5563',
      bottom: 'baggy-jeans',
      bottomColor: '#2563EB',
      shoes: 'sneakers',
      shoesColor: '#FFFFFF',
      accessory: 'none',
      bgColor: 'bg-gradient-to-br from-indigo-500 to-purple-600',
    },
  },
  {
    name: 'Cyberpunk Ninja 🥷',
    config: {
      isCustom: true,
      skin: '#FFDBAC',
      hairStyle: 'anime',
      hairColor: '#00DBE9',
      eyes: 'cool',
      top: 'cyber-armor',
      topColor: '#111111',
      bottom: 'tech-joggers',
      bottomColor: '#111111',
      shoes: 'boots',
      shoesColor: '#111111',
      accessory: 'sword',
      bgColor: 'bg-gradient-to-br from-slate-700 to-slate-900',
    },
  },
  {
    name: 'Hype Streetwear 👟',
    config: {
      isCustom: true,
      skin: '#C68642',
      hairStyle: 'cap',
      hairColor: '#FF007A',
      eyes: 'glasses',
      top: 'hoodie',
      topColor: '#111111',
      bottom: 'baggy-jeans',
      bottomColor: '#2563EB',
      shoes: 'sneakers',
      shoesColor: '#FFFFFF',
      accessory: 'chain',
      bgColor: 'bg-gradient-to-br from-amber-500 to-orange-600',
    },
  },
  {
    name: 'Cyber Diva 🎤',
    config: {
      isCustom: true,
      skin: '#FFDBAC',
      hairStyle: 'long',
      hairColor: '#FF007A',
      eyes: 'laser',
      top: 'crop-top',
      topColor: '#FF007A',
      bottom: 'skirt',
      bottomColor: '#111111',
      shoes: 'sneakers',
      shoesColor: '#FF007A',
      accessory: 'gaming-headset',
      bgColor: 'bg-gradient-to-br from-pink-500 to-rose-600',
    },
  },
  {
    name: 'Gamer Pro 🎮',
    config: {
      isCustom: true,
      skin: '#FFDBAC',
      hairStyle: 'curly',
      hairColor: '#8B5CF6',
      eyes: 'cool',
      top: 'street-tshirt',
      topColor: '#00DBE9',
      bottom: 'cargo-pants',
      bottomColor: '#111111',
      shoes: 'sneakers',
      shoesColor: '#00DBE9',
      accessory: 'gaming-headset',
      bgColor: 'bg-gradient-to-br from-indigo-500 to-purple-600',
    },
  },
];

type TabType = 'body' | 'hair' | 'eyes' | 'top' | 'bottom' | 'shoes' | 'accessory' | 'bg' | 'upload';

export default function AvatarBuilder({
  initialAvatarString,
  onSave,
  onCancel,
  currentTheme = 'clair',
}: AvatarBuilderProps) {
  // Parse initial config or generate default
  const getDefaultConfig = (): AvatarConfig => {
    if (initialAvatarString && initialAvatarString.startsWith('{')) {
      try {
        return JSON.parse(initialAvatarString);
      } catch (e) {
        // Fallback to default
      }
    }
    return {
      isCustom: true,
      skin: '#FFDBAC',
      hairStyle: 'anime',
      hairColor: '#000000',
      eyes: 'classic',
      top: 'hoodie',
      topColor: '#FF007A',
      bottom: 'baggy-jeans',
      bottomColor: '#2563EB',
      shoes: 'sneakers',
      shoesColor: '#FFFFFF',
      accessory: 'none',
      bgColor: 'bg-gradient-to-br from-indigo-500 to-purple-600',
    };
  };

  const [customImage, setCustomImage] = useState<string | null>(() => {
    if (
      initialAvatarString &&
      (initialAvatarString.startsWith('data:image/') ||
        initialAvatarString.startsWith('http://') ||
        initialAvatarString.startsWith('https://') ||
        initialAvatarString.startsWith('/') ||
        initialAvatarString.includes('.'))
    ) {
      return initialAvatarString;
    }
    return null;
  });

  const [config, setConfig] = useState<AvatarConfig>(getDefaultConfig());
  const [activeTab, setActiveTab] = useState<TabType>(() => {
    if (
      initialAvatarString &&
      (initialAvatarString.startsWith('data:image/') ||
        initialAvatarString.startsWith('http://') ||
        initialAvatarString.startsWith('https://') ||
        initialAvatarString.startsWith('/') ||
        initialAvatarString.includes('.'))
    ) {
      return 'upload';
    }
    return 'body';
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setCustomImage(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const updateField = (field: keyof AvatarConfig, value: string) => {
    setConfig((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleRandomize = () => {
    const randomSkin = SKIN_COLORS[Math.floor(Math.random() * SKIN_COLORS.length)].value;
    const randomHairStyle = HAIR_STYLES[Math.floor(Math.random() * HAIR_STYLES.length)].id;
    const randomHairColor = HAIR_COLORS[Math.floor(Math.random() * HAIR_COLORS.length)].value;
    const randomEyeStyle = EYE_STYLES[Math.floor(Math.random() * EYE_STYLES.length)].id;
    const randomTopStyle = TOP_STYLES[Math.floor(Math.random() * TOP_STYLES.length)].id;
    const randomTopColor = TOP_COLORS[Math.floor(Math.random() * TOP_COLORS.length)].value;
    const randomBottomStyle = BOTTOM_STYLES[Math.floor(Math.random() * BOTTOM_STYLES.length)].id;
    const randomBottomColor = BOTTOM_COLORS[Math.floor(Math.random() * BOTTOM_COLORS.length)].value;
    const randomShoeStyle = SHOES_STYLES[Math.floor(Math.random() * SHOES_STYLES.length)].id;
    const randomShoeColor = SHOES_COLORS[Math.floor(Math.random() * SHOES_COLORS.length)].value;
    const randomAccessory = ACCESSORY_STYLES[Math.floor(Math.random() * ACCESSORY_STYLES.length)].id;
    const randomBg = BACKGROUND_GRADIENTS[Math.floor(Math.random() * BACKGROUND_GRADIENTS.length)].value;

    setConfig({
      isCustom: true,
      skin: randomSkin,
      hairStyle: randomHairStyle,
      hairColor: randomHairColor,
      eyes: randomEyeStyle,
      top: randomTopStyle,
      topColor: randomTopColor,
      bottom: randomBottomStyle,
      bottomColor: randomBottomColor,
      shoes: randomShoeStyle,
      shoesColor: randomShoeColor,
      accessory: randomAccessory,
      bgColor: randomBg,
    });
  };

  const handleApplyPreset = (presetConfig: AvatarConfig) => {
    setConfig({ ...presetConfig });
  };

  const handleSave = () => {
    if (customImage) {
      onSave(customImage);
    } else {
      onSave(JSON.stringify(config));
    }
  };

  const tabs: { id: TabType; label: string }[] = [
    { id: 'upload', label: '📸 Photo Perso' },
    { id: 'body', label: 'Peau' },
    { id: 'hair', label: 'Cheveux' },
    { id: 'eyes', label: 'Regard' },
    { id: 'top', label: 'Hauts' },
    { id: 'bottom', label: 'Bas' },
    { id: 'shoes', label: 'Chaussures' },
    { id: 'accessory', label: 'Accessoire' },
    { id: 'bg', label: 'Fond' },
  ];

  const kineticMode = currentTheme === 'kinetic';

  return (
    <div className={`p-4 rounded-3xl flex flex-col md:flex-row gap-5 items-stretch min-h-[480px] max-w-4xl mx-auto ${
      kineticMode
        ? 'kinetic-glass border border-kinetic-rose/20 text-white shadow-[0_10px_30px_rgba(255,0,122,0.15)]'
        : 'bg-white border border-slate-100 text-slate-800 shadow-xl'
    }`}>
      
      {/* LEFT COLUMN: Visual Preview Card */}
      <div className="md:w-2/5 flex flex-col items-center justify-between p-4 bg-slate-950/20 rounded-2xl border border-slate-800/10 min-h-[350px] shrink-0">
        <div className="text-center w-full mb-2">
          <h3 className={`text-sm font-black uppercase tracking-wider ${kineticMode ? 'text-kinetic-cyan' : 'text-indigo-600'}`}>
            {customImage ? "Votre Photo de Profil" : "Aperçu de l'Avatar"}
          </h3>
          <p className="text-[10px] text-slate-400">
            {customImage ? "Image importée" : "Modifications en temps réel (de la tête aux pieds)"}
          </p>
        </div>

        {/* Huge Full/Head Render */}
        <div className="relative group flex items-center justify-center flex-1">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none rounded-2xl z-10" />
          <AvatarRenderer
            avatarString={customImage || JSON.stringify(config)}
            size="xl"
            mode={customImage ? "head" : "full"}
            className={`${customImage ? "w-36 h-36 rounded-2xl" : "w-36 h-72 rounded-3xl"} border-2 border-white/20 shadow-2xl transition-transform duration-500 scale-102 group-hover:scale-105`}
          />
        </div>

        {/* Controls below Preview */}
        <div className="flex gap-2 w-full mt-4">
          <button
            type="button"
            onClick={handleRandomize}
            disabled={!!customImage}
            className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              customImage
                ? 'opacity-40 cursor-not-allowed bg-zinc-800 text-slate-500'
                : kineticMode
                ? 'bg-kinetic-cyan/15 hover:bg-kinetic-cyan/30 text-kinetic-cyan border border-kinetic-cyan/35'
                : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border border-indigo-100'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            Aléatoire
          </button>
        </div>
      </div>

      {/* RIGHT COLUMN: Tab selectors & customization choices */}
      <div className="flex-1 flex flex-col justify-between gap-4">
        
        {/* Presets/Templates shortcut */}
        <div className="bg-slate-950/20 p-2.5 rounded-2xl border border-slate-800/10">
          <div className="flex items-center gap-1.5 mb-2">
            <Wand2 className={`w-3.5 h-3.5 ${kineticMode ? 'text-kinetic-rose' : 'text-indigo-500'}`} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Tenues à la mode complètes
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => handleApplyPreset(p.config)}
                className={`text-[9px] font-extrabold px-2.5 py-1 rounded-lg transition-all border ${
                  kineticMode
                    ? 'bg-kinetic-rose/10 hover:bg-kinetic-rose/25 text-white border-kinetic-rose/20 hover:border-kinetic-rose/40'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tabs Bar */}
        <div className="flex overflow-x-auto gap-1 pb-1 scrollbar-thin scrollbar-thumb-slate-200/50">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`text-[10px] font-bold px-2.5 py-1 rounded-xl transition-all whitespace-nowrap shrink-0 border ${
                activeTab === tab.id
                  ? kineticMode
                    ? 'bg-kinetic-rose text-white border-kinetic-rose shadow-[0_0_10px_rgba(255,0,122,0.3)]'
                    : 'bg-indigo-600 text-white border-indigo-600'
                  : kineticMode
                    ? 'bg-zinc-900/60 text-slate-300 border-zinc-800 hover:bg-zinc-800'
                    : 'bg-slate-50 text-slate-500 border-slate-100 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Active Content Body */}
        <div className="flex-1 overflow-y-auto max-h-[220px] p-2 bg-slate-950/10 rounded-2xl border border-slate-800/10">
          
          {/* PHOTO PERSO TAB */}
          {activeTab === 'upload' && (
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-400 block mb-1">
                Importer votre propre image de profil
              </span>
              
              {/* Drag & Drop Zone */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      if (typeof reader.result === 'string') {
                        setCustomImage(reader.result);
                      }
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
                  customImage
                    ? 'border-green-500/40 bg-green-500/5'
                    : kineticMode
                    ? 'border-kinetic-rose/30 hover:border-kinetic-rose/60 bg-kinetic-rose/5'
                    : 'border-indigo-200 hover:border-indigo-400 bg-indigo-50/20'
                }`}
              >
                <div className="flex flex-col items-center justify-center space-y-2">
                  <div className={`p-3 rounded-full ${
                    customImage
                      ? 'bg-green-500/10 text-green-400'
                      : kineticMode
                      ? 'bg-kinetic-rose/10 text-kinetic-rose'
                      : 'bg-indigo-100 text-indigo-600'
                  }`}>
                    <Upload className="w-6 h-6" />
                  </div>
                  
                  {customImage ? (
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-green-400">Image importée avec succès !</p>
                      <p className="text-[10px] text-slate-400">Glissez-déposez une autre image pour la remplacer</p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <p className="text-xs font-bold">Glissez-déposez votre image ici</p>
                      <p className="text-[10px] text-slate-400">ou cliquez pour parcourir les fichiers</p>
                    </div>
                  )}

                  <label className={`text-[10px] font-bold px-3 py-1.5 rounded-xl cursor-pointer transition-all ${
                    customImage
                      ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      : kineticMode
                      ? 'bg-kinetic-rose text-white shadow-md'
                      : 'bg-indigo-600 text-white shadow-md'
                  }`}>
                    {customImage ? 'Modifier la photo' : 'Sélectionner un fichier'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </label>
                </div>
              </div>

              {/* Info text */}
              <div className="p-3 bg-slate-950/25 rounded-xl border border-slate-800/20 text-[10px] text-slate-400 leading-relaxed">
                💡 <span className="font-semibold text-slate-300">Format recommandé :</span> PNG, JPG ou GIF. L'image sera automatiquement mise à jour dans les discussions et le classement.
              </div>

              {/* Action for Custom Image */}
              {customImage && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomImage(null);
                  }}
                  className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Supprimer et revenir à l'avatar vectoriel
                </button>
              )}
            </div>
          )}

          {/* BODY (SKIN) TAB */}
          {activeTab === 'body' && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-2">
                  Couleur de peau / Corps
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {SKIN_COLORS.map((skin) => (
                    <button
                      key={skin.value}
                      type="button"
                      onClick={() => updateField('skin', skin.value)}
                      className={`p-2 rounded-xl flex items-center gap-2 border text-left transition-all ${
                        config.skin === skin.value
                          ? kineticMode
                            ? 'bg-kinetic-cyan/15 text-white border-kinetic-cyan'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : kineticMode
                            ? 'bg-zinc-900 text-slate-300 border-zinc-800 hover:border-zinc-700'
                            : 'bg-white text-slate-600 border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                        style={{ backgroundColor: skin.value }}
                      />
                      <span className="text-[10px] font-semibold truncate">{skin.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* HAIR TAB */}
          {activeTab === 'hair' && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-2">
                  Coupe de cheveux
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {HAIR_STYLES.map((hair) => (
                    <button
                      key={hair.id}
                      type="button"
                      onClick={() => updateField('hairStyle', hair.id)}
                      className={`p-2 rounded-xl flex items-center gap-2 border text-left transition-all ${
                        config.hairStyle === hair.id
                          ? kineticMode
                            ? 'bg-kinetic-cyan/15 text-white border-kinetic-cyan'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : kineticMode
                            ? 'bg-zinc-900 text-slate-300 border-zinc-800'
                            : 'bg-white text-slate-600 border-slate-100'
                      }`}
                    >
                      <span className="text-lg shrink-0">{hair.preview}</span>
                      <span className="text-[10px] font-semibold truncate">{hair.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {config.hairStyle !== 'none' && (
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block mb-2">
                    Couleur des cheveux
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {HAIR_COLORS.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => updateField('hairColor', color.value)}
                        className={`p-2 rounded-xl flex items-center gap-2 border text-left transition-all ${
                          config.hairColor === color.value
                            ? kineticMode
                              ? 'bg-kinetic-cyan/15 text-white border-kinetic-cyan'
                              : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                            : kineticMode
                              ? 'bg-zinc-900 text-slate-300 border-zinc-800'
                              : 'bg-white text-slate-600 border-slate-100'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                          style={{ backgroundColor: color.value }}
                        />
                        <span className="text-[10px] font-semibold truncate">{color.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* EYES TAB */}
          {activeTab === 'eyes' && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-2">
                  Style des Yeux / Lunettes
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {EYE_STYLES.map((eye) => (
                    <button
                      key={eye.id}
                      type="button"
                      onClick={() => updateField('eyes', eye.id)}
                      className={`p-2 rounded-xl flex items-center gap-2 border text-left transition-all ${
                        config.eyes === eye.id
                          ? kineticMode
                            ? 'bg-kinetic-cyan/15 text-white border-kinetic-cyan'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : kineticMode
                            ? 'bg-zinc-900 text-slate-300 border-zinc-800'
                            : 'bg-white text-slate-600 border-slate-100'
                      }`}
                    >
                      <span className="text-lg shrink-0">{eye.preview}</span>
                      <span className="text-[10px] font-semibold truncate">{eye.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TOP TAB */}
          {activeTab === 'top' && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-2">
                  Modèle de Vêtement Haut (Trendy Tops)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {TOP_STYLES.map((topItem) => (
                    <button
                      key={topItem.id}
                      type="button"
                      onClick={() => updateField('top', topItem.id)}
                      className={`p-2 rounded-xl flex items-center justify-between border text-left transition-all ${
                        config.top === topItem.id
                          ? kineticMode
                            ? 'bg-kinetic-cyan/15 text-white border-kinetic-cyan'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : kineticMode
                            ? 'bg-zinc-900 text-slate-300 border-zinc-800'
                            : 'bg-white text-slate-600 border-slate-100'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold block truncate">{topItem.name}</span>
                        <span className={`text-[8px] font-black uppercase ${
                          config.top === topItem.id ? 'text-kinetic-rose' : 'text-slate-400'
                        }`}>{topItem.price}</span>
                      </div>
                      <span className="text-sm">🧥</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-2">
                  Couleur du vêtement
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {TOP_COLORS.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => updateField('topColor', color.value)}
                      className={`p-2 rounded-xl flex items-center gap-2 border text-left transition-all ${
                        config.topColor === color.value
                          ? kineticMode
                            ? 'bg-kinetic-cyan/15 text-white border-kinetic-cyan'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : kineticMode
                            ? 'bg-zinc-900 text-slate-300 border-zinc-800'
                            : 'bg-white text-slate-600 border-slate-100'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                        style={{ backgroundColor: color.value }}
                      />
                      <span className="text-[10px] font-semibold truncate">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* BOTTOM TAB */}
          {activeTab === 'bottom' && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-2">
                  Modèle de Vêtement Bas (Trendy Bottoms)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {BOTTOM_STYLES.map((botItem) => (
                    <button
                      key={botItem.id}
                      type="button"
                      onClick={() => updateField('bottom', botItem.id)}
                      className={`p-2 rounded-xl flex items-center justify-between border text-left transition-all ${
                        config.bottom === botItem.id
                          ? kineticMode
                            ? 'bg-kinetic-cyan/15 text-white border-kinetic-cyan'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : kineticMode
                            ? 'bg-zinc-900 text-slate-300 border-zinc-800'
                            : 'bg-white text-slate-600 border-slate-100'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold block truncate">{botItem.name}</span>
                        <span className={`text-[8px] font-black uppercase ${
                          config.bottom === botItem.id ? 'text-kinetic-rose' : 'text-slate-400'
                        }`}>{botItem.price}</span>
                      </div>
                      <span className="text-sm">👖</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-2">
                  Couleur du bas
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {BOTTOM_COLORS.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => updateField('bottomColor', color.value)}
                      className={`p-2 rounded-xl flex items-center gap-2 border text-left transition-all ${
                        config.bottomColor === color.value
                          ? kineticMode
                            ? 'bg-kinetic-cyan/15 text-white border-kinetic-cyan'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : kineticMode
                            ? 'bg-zinc-900 text-slate-300 border-zinc-800'
                            : 'bg-white text-slate-600 border-slate-100'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                        style={{ backgroundColor: color.value }}
                      />
                      <span className="text-[10px] font-semibold truncate">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SHOES TAB */}
          {activeTab === 'shoes' && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-2">
                  Chaussures (Sneakers & Bottines)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {SHOES_STYLES.map((shoe) => (
                    <button
                      key={shoe.id}
                      type="button"
                      onClick={() => updateField('shoes', shoe.id)}
                      className={`p-2 rounded-xl flex items-center justify-between border text-left transition-all ${
                        config.shoes === shoe.id
                          ? kineticMode
                            ? 'bg-kinetic-cyan/15 text-white border-kinetic-cyan'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : kineticMode
                            ? 'bg-zinc-900 text-slate-300 border-zinc-800'
                            : 'bg-white text-slate-600 border-slate-100'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold block truncate">{shoe.name}</span>
                        <span className={`text-[8px] font-black uppercase ${
                          config.shoes === shoe.id ? 'text-kinetic-rose' : 'text-slate-400'
                        }`}>{shoe.price}</span>
                      </div>
                      <span className="text-sm">👟</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-2">
                  Couleur des chaussures
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {SHOES_COLORS.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => updateField('shoesColor', color.value)}
                      className={`p-2 rounded-xl flex items-center gap-2 border text-left transition-all ${
                        config.shoesColor === color.value
                          ? kineticMode
                            ? 'bg-kinetic-cyan/15 text-white border-kinetic-cyan'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : kineticMode
                            ? 'bg-zinc-900 text-slate-300 border-zinc-800'
                            : 'bg-white text-slate-600 border-slate-100'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                        style={{ backgroundColor: color.value }}
                      />
                      <span className="text-[10px] font-semibold truncate">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ACCESSORY TAB */}
          {activeTab === 'accessory' && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-2">
                  Accessoire Spécialisé Cyber / Hype
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {ACCESSORY_STYLES.map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => updateField('accessory', acc.id)}
                      className={`p-2 rounded-xl flex items-center gap-2 border text-left transition-all ${
                        config.accessory === acc.id
                          ? kineticMode
                            ? 'bg-kinetic-cyan/15 text-white border-kinetic-cyan'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : kineticMode
                            ? 'bg-zinc-900 text-slate-300 border-zinc-800'
                            : 'bg-white text-slate-600 border-slate-100'
                      }`}
                    >
                      <span className="text-lg shrink-0">{acc.preview}</span>
                      <span className="text-[10px] font-semibold truncate">{acc.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* BG TAB */}
          {activeTab === 'bg' && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-2">
                  Dégradé d'Arrière-plan
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {BACKGROUND_GRADIENTS.map((gradient) => (
                    <button
                      key={gradient.value}
                      type="button"
                      onClick={() => updateField('bgColor', gradient.value)}
                      className={`p-2 rounded-xl flex items-center gap-2 border text-left transition-all ${
                        config.bgColor === gradient.value
                          ? kineticMode
                            ? 'bg-kinetic-cyan/15 text-white border-kinetic-cyan'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : kineticMode
                            ? 'bg-zinc-900 text-slate-300 border-zinc-800'
                            : 'bg-white text-slate-600 border-slate-100'
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-md ${gradient.value} border border-white/20 shrink-0`} />
                      <span className="text-[10px] font-semibold truncate">{gradient.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-800/15">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all active:scale-95 ${
                kineticMode
                  ? 'bg-zinc-900 text-slate-400 hover:text-white border border-zinc-800'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              Annuler
            </button>
          )}
          <button
            type="button"
            onClick={handleSave}
            className={`px-5 py-2 text-xs font-black rounded-xl transition-all active:scale-95 flex items-center gap-1.5 uppercase tracking-wider ${
              kineticMode
                ? 'bg-kinetic-rose hover:bg-kinetic-rose/85 text-white glow-btn-rose shadow-md'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
            }`}
          >
            <Check className="w-4 h-4" />
            Valider l'Avatar
          </button>
        </div>

      </div>

    </div>
  );
}
