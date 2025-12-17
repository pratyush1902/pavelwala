'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight, FaWhatsapp, FaLeaf, FaLightbulb, FaWater } from 'react-icons/fa';

export default function ProductsPage() {
  const products = [
    {
      id: 1,
      name: 'Eco-Core™ Classic',
      description: 'The world’s first carbon-negative paver. Made from 80% recycled industrial waste (Fly Ash & Slag).',
      colors: ['Ash Grey', 'Charcoal', 'Earth Red', 'Eco-Green'],
      sizes: ['200x100x60mm', '200x100x80mm'],
      image: 'https://images.unsplash.com/photo-1757585920868-f75d1f7c8179?q=80&w=1074&auto=format&fit=crop',
      features: ['Carbon Negative', 'LEED Certified', 'M50 Grade Strength', 'Heat Resistant'],
      badge: 'Bestseller',
      badgeColor: 'bg-green-500'
    },
    {
      id: 2,
      name: 'Lumi-Path™ Glow Series',
      description: 'Smart photoluminescent pavers that absorb sunlight and glow for 8+ hours at night. Zero electricity.',
      colors: ['Neon Green Glow', 'Ocean Blue Glow', 'Aqua'],
      sizes: ['150x150x60mm', '200x200x60mm'],
      image: ' https://hub.countymaterials.com/hubfs/Imported_Blog_Media/2021_CMC_LS_glowpath_cmyk_2_432d4cdc2211ddf5e7f1acead5386380.jpg',
      features: ['Zero Energy Lighting', '10yr Glow Warranty', 'Safety Marking', 'Premium Finish'],
      badge: 'New Tech',
      badgeColor: 'bg-yellow-500'
    },
    {
      id: 3,
      name: 'Aqua-Flow Permeable',
      description: 'Engineered for flood control. Allows rainwater to drain through the block into the groundwater table.',
      colors: ['Natural Stone', 'Grey', 'Sandstone'],
      sizes: ['200x100x80mm', '250x125x80mm'],
      image: 'https://www.roadstone.ie/sites/default/files/styles/slide/public/2022-06/Aqua-Riven-1920-e1599484339250-1-1080x800.jpg?itok=M31yL88ep',
      features: ['Prevents Flooding', 'Groundwater Recharge', 'High Porosity', 'Anti-Skid'],
      badge: 'Eco-Friendly',
      badgeColor: 'bg-blue-500'
    },
    {
      id: 4,
      name: 'The Mosaic (Custom)',
      description: 'Digitally designed interlocking patterns. You design the pattern on our app, we build it.',
      colors: ['Custom Mix', 'Gradient', 'Pixel Art'],
      sizes: ['Zig-Zag', 'I-Shape', 'Hexagon'],
      image: 'https://whytile.com/wp-content/uploads/2023/01/rivulation-5.jpg',
      features: ['App Designed', 'Unique Interlock', 'Fade Resistant', 'High Traffic Ready'],
    },
    {
      id: 5,
      name: 'Wood-Finish Concrete',
      description: 'The aesthetic of timber with the durability of M40 concrete. Perfect for garden patios and decks.',
      colors: ['Teak', 'Walnut', 'Oak', 'Mahogany'],
      sizes: ['600x150x60mm (Plank)'],
      image: 'https://i0.wp.com/basalite.com/wp-content/uploads/2022/02/woodgrain-driftwood.jpg?fit=800%2C673&ssl=1',
      features: ['No Rotting', 'Termite Proof', 'Natural Texture', 'Maintenance Free'],
    },
    {
      id: 6,
      name: 'Industrial Heavy-Duty',
      description: 'Extreme load-bearing blocks designed for petrol pumps, warehouses, and industrial yards.',
      colors: ['Industrial Grey', 'Safety Yellow'],
      sizes: ['Customizable Thickness (80mm-120mm)'],
      image: 'https://primepavers.in/wp-content/uploads/2022/10/zigzag.png',
      features: ['60-Ton Capacity', 'Abrasion Resistant', 'Chemical Resistant', 'Heavy Interlock'],
    },
  ];

  return (
    <div className="min-h-screen py-12">
      {/* Hero Section */}
      <section className="container mx-auto px-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Smart Surfaces for <span className="gradient-text">Modern Living</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From <strong>Carbon-Negative</strong> sustainability to <strong>Glow-in-the-Dark</strong> innovation. Explore the next generation of hardscaping.
          </p>
        </motion.div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card group overflow-hidden relative"
            >
              {/* Optional Badge */}
              {product.badge && (
                <div className={`absolute top-4 right-4 z-10 ${product.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg`}>
                  {product.badge}
                </div>
              )}

              <div className="relative h-64 overflow-hidden rounded-xl mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              <h3 className="text-2xl font-bold mb-3 group-hover:text-red-600 transition-colors">
                {product.name}
              </h3>

              <p className="text-gray-600 mb-4 text-sm leading-relaxed">{product.description}</p>

              <div className="mb-4">
                <h4 className="font-semibold text-sm text-gray-700 mb-2">Colors/Variants:</h4>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color, i) => (
                    <span key={i} className="bg-gray-100 px-3 py-1 rounded-full text-xs font-medium text-gray-600">
                      {color}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-sm text-gray-700 mb-2">Key Specs:</h4>
                <ul className="space-y-1">
                  {product.features.map((feature, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start">
                      <span className="text-green-500 mr-2 font-bold">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3 mt-auto">
                <a
                  href={`https://wa.me/9667736777?text=I'm interested in the ${product.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all shadow-md hover:shadow-lg"
                >
                  <FaWhatsapp />
                  <span>Get Quote</span>
                </a>
                <Link
                  href="/customize"
                  className="flex-1 btn-secondary py-2 text-center border-2 border-gray-200 hover:border-red-500 hover:text-red-600 transition-all"
                >
                  Visualize (AR)
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-12 text-center border border-white/40 shadow-2xl"
        >
          <h2 className="text-4xl font-bold mb-6">
            Design Your Own <span className="gradient-text">Dream Pattern</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Use our <strong>D2C Configurator</strong> to mix shapes, colors, and glow-elements. See it in your driveway using Augmented Reality.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/customize" className="btn-primary inline-flex items-center space-x-2">
              <span>Launch Configurator</span>
              <FaArrowRight />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Request Free Sample
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}