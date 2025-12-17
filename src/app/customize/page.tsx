'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaPalette, FaFont, FaShapes } from 'react-icons/fa';

export default function CustomizePage() {
  const [customization, setCustomization] = useState({
    paverType: 'interlocking',
    primaryColor: '#c8102e',
    secondaryColor: '#1a1a1a',
    text: '',
    pattern: 'standard',
    size: '200x100x60mm',
  });

  const paverTypes = [
    { value: 'interlocking', label: 'Interlocking', icon: '🔲' },
    { value: 'cobblestone', label: 'Cobblestone', icon: '🟫' },
    { value: 'hexagonal', label: 'Hexagonal', icon: '⬡' },
    { value: 'zigzag', label: 'Zigzag', icon: '⚡' },
  ];

  const colors = [
    { name: 'Red', value: '#c8102e' },
    { name: 'Black', value: '#1a1a1a' },
    { name: 'Yellow', value: '#ffd700' },
    { name: 'Grey', value: '#808080' },
    { name: 'White', value: '#ffffff' },
    { name: 'Terracotta', value: '#e2725b' },
    { name: 'Brown', value: '#654321' },
    { name: 'Charcoal', value: '#36454f' },
  ];

  const patterns = [
    { value: 'standard', label: 'Standard' },
    { value: 'herringbone', label: 'Herringbone' },
    { value: 'basket-weave', label: 'Basket Weave' },
    { value: 'running-bond', label: 'Running Bond' },
    { value: 'circular', label: 'Circular' },
  ];

  const sizes = [
    '200x100x60mm',
    '200x100x80mm',
    '250x125x60mm',
    '250x125x80mm',
    '300x150x60mm',
  ];

  const handleWhatsAppOrder = () => {
    const message = `Hi! I'd like to order custom paver blocks with the following specifications:
    
Paver Type: ${paverTypes.find(p => p.value === customization.paverType)?.label}
Primary Color: ${colors.find(c => c.value === customization.primaryColor)?.name}
Secondary Color: ${colors.find(c => c.value === customization.secondaryColor)?.name}
Pattern: ${patterns.find(p => p.value === customization.pattern)?.label}
Size: ${customization.size}
${customization.text ? `Custom Text: ${customization.text}` : ''}

Please provide a quote and delivery details.`;

    window.open(`https://wa.me/9667736777?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen py-12">
      {/* Hero Section with Background */}
      <div className="relative mb-12 overflow-hidden rounded-3xl mx-4">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1170&auto=format&fit=crop"
            alt="Customize Pavers"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70" />
        </div>
        <div className="relative container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              <span className="gradient-text">Customize</span> Your Paver Blocks
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Design your perfect paver blocks with our interactive customization tool. Choose colors, patterns, and even add custom text!
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4">

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Customization Options */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Paver Type Selection */}
            <div className="card">
              <div className="flex items-center space-x-2 mb-4">
                <FaShapes className="text-red-600 text-xl" />
                <h3 className="text-xl font-bold">Paver Type</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {paverTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setCustomization({ ...customization, paverType: type.value })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      customization.paverType === type.value
                        ? 'border-red-600 bg-red-50'
                        : 'border-gray-200 hover:border-red-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">{type.icon}</div>
                    <div className="font-semibold">{type.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="card">
              <div className="flex items-center space-x-2 mb-4">
                <FaPalette className="text-red-600 text-xl" />
                <h3 className="text-xl font-bold">Colors</h3>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Primary Color</label>
                <div className="grid grid-cols-4 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setCustomization({ ...customization, primaryColor: color.value })}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        customization.primaryColor === color.value
                          ? 'border-red-600 ring-2 ring-red-200'
                          : 'border-gray-200'
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    >
                      {color.value === '#ffffff' && <span className="text-gray-400">⚪</span>}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Secondary Color (Optional)</label>
                <div className="grid grid-cols-4 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setCustomization({ ...customization, secondaryColor: color.value })}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        customization.secondaryColor === color.value
                          ? 'border-red-600 ring-2 ring-red-200'
                          : 'border-gray-200'
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    >
                      {color.value === '#ffffff' && <span className="text-gray-400">⚪</span>}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pattern Selection */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Pattern</h3>
              <div className="grid grid-cols-2 gap-3">
                {patterns.map((pattern) => (
                  <button
                    key={pattern.value}
                    onClick={() => setCustomization({ ...customization, pattern: pattern.value })}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      customization.pattern === pattern.value
                        ? 'border-red-600 bg-red-50'
                        : 'border-gray-200 hover:border-red-300'
                    }`}
                  >
                    {pattern.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Size</h3>
              <select
                value={customization.size}
                onChange={(e) => setCustomization({ ...customization, size: e.target.value })}
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none"
              >
                {sizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            {/* Custom Text */}
            <div className="card">
              <div className="flex items-center space-x-2 mb-4">
                <FaFont className="text-red-600 text-xl" />
                <h3 className="text-xl font-bold">Custom Text (Optional)</h3>
              </div>
              <input
                type="text"
                value={customization.text}
                onChange={(e) => setCustomization({ ...customization, text: e.target.value })}
                placeholder="Enter custom text or logo name"
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none"
                maxLength={50}
              />
              <p className="text-sm text-gray-500 mt-2">
                Add company name, logo, or decorative text (max 50 characters)
              </p>
            </div>
          </motion.div>

          {/* Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:sticky lg:top-24 h-fit"
          >
            <div className="card">
              <h3 className="text-xl font-bold mb-6">Preview</h3>
              
              {/* Paver Preview */}
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-8 mb-6 overflow-hidden">
                {/* Interlocking Pattern */}
                {customization.paverType === 'interlocking' && (
                  <div className="grid grid-cols-3 gap-2 max-w-sm mx-auto">
                    {[...Array(9)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="aspect-square rounded-lg shadow-lg flex items-center justify-center text-xs font-bold"
                        style={{
                          backgroundColor: i % 2 === 0 ? customization.primaryColor : customization.secondaryColor,
                          color: customization.primaryColor === '#ffffff' || customization.secondaryColor === '#ffffff' ? '#333' : '#fff',
                        }}
                      >
                        {customization.text && i === 4 && (
                          <span className="text-center break-all px-1">{customization.text}</span>
                        )}
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Cobblestone Pattern */}
                {customization.paverType === 'cobblestone' && (
                  <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto">
                    {[...Array(16)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.03 }}
                        className="aspect-square rounded-full shadow-lg flex items-center justify-center text-xs font-bold"
                        style={{
                          backgroundColor: i % 3 === 0 ? customization.primaryColor : customization.secondaryColor,
                          color: customization.primaryColor === '#ffffff' || customization.secondaryColor === '#ffffff' ? '#333' : '#fff',
                        }}
                      >
                        {customization.text && i === 6 && (
                          <span className="text-center break-all px-1 scale-75">{customization.text}</span>
                        )}
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Hexagonal Pattern */}
                {customization.paverType === 'hexagonal' && (
                  <div className="flex flex-col items-center max-w-sm mx-auto">
                    {[0, 1, 2].map((row) => (
                      <div key={row} className="flex" style={{ marginLeft: row % 2 === 1 ? '30px' : '0px' }}>
                        {[...Array(row % 2 === 1 ? 2 : 3)].map((_, col) => (
                          <motion.div
                            key={`${row}-${col}`}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: (row * 3 + col) * 0.05 }}
                            className="m-1 shadow-lg flex items-center justify-center text-xs font-bold relative"
                            style={{
                              width: '60px',
                              height: '70px',
                              backgroundColor: (row + col) % 2 === 0 ? customization.primaryColor : customization.secondaryColor,
                              color: customization.primaryColor === '#ffffff' || customization.secondaryColor === '#ffffff' ? '#333' : '#fff',
                              clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)',
                            }}
                          >
                            {customization.text && row === 1 && col === 0 && (
                              <span className="text-center break-all px-1 scale-75">{customization.text}</span>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                {/* Zigzag Pattern */}
                {customization.paverType === 'zigzag' && (
                  <div className="max-w-sm mx-auto">
                    {[0, 1, 2, 3].map((row) => (
                      <div key={row} className="flex justify-center">
                        {[...Array(4)].map((_, col) => (
                          <motion.div
                            key={`${row}-${col}`}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: (row * 4 + col) * 0.03 }}
                            className="shadow-lg flex items-center justify-center text-xs font-bold relative m-0.5"
                            style={{
                              width: '50px',
                              height: '50px',
                              backgroundColor: (row + col) % 2 === 0 ? customization.primaryColor : customization.secondaryColor,
                              color: customization.primaryColor === '#ffffff' || customization.secondaryColor === '#ffffff' ? '#333' : '#fff',
                              clipPath: col % 2 === 0 
                                ? 'polygon(0 0, 100% 0, 100% 100%, 50% 100%, 0 50%)'
                                : 'polygon(0 0, 50% 0, 100% 50%, 100% 100%, 0 100%)',
                              transform: row % 2 === 1 ? 'scaleX(-1)' : 'none',
                            }}
                          >
                            {customization.text && row === 1 && col === 1 && (
                              <span className="text-center break-all px-1 scale-75" style={{ transform: row % 2 === 1 ? 'scaleX(-1)' : 'none' }}>
                                {customization.text}
                              </span>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Specifications Summary */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h4 className="font-bold mb-3">Your Specifications:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-semibold">
                      {paverTypes.find(p => p.value === customization.paverType)?.label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Primary Color:</span>
                    <span className="font-semibold">
                      {colors.find(c => c.value === customization.primaryColor)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Secondary Color:</span>
                    <span className="font-semibold">
                      {colors.find(c => c.value === customization.secondaryColor)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Pattern:</span>
                    <span className="font-semibold">
                      {patterns.find(p => p.value === customization.pattern)?.label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Size:</span>
                    <span className="font-semibold">{customization.size}</span>
                  </div>
                  {customization.text && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Custom Text:</span>
                      <span className="font-semibold">{customization.text}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Order Button */}
              <button
                onClick={handleWhatsAppOrder}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all transform hover:scale-105"
              >
                <FaWhatsapp className="text-2xl" />
                <span>Send Design to WhatsApp</span>
              </button>
              
              <p className="text-sm text-gray-500 text-center mt-4">
                Click to send your custom design specifications via WhatsApp for a quote
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
