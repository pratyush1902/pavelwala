
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaCogs, FaTruck, FaAward, FaPaintBrush, FaShieldAlt, FaWhatsapp, FaArrowRight, FaLeaf, FaLightbulb, FaLaptop, FaRecycle } from 'react-icons/fa';

export default function Home() {
  const features = [
    {
      icon: <FaRecycle className="text-4xl text-red-600" />,
      title: 'Eco-Core Technology',
      description: 'Carbon-negative blocks made from 80% recycled industrial waste',
    },
    {
      icon: <FaLightbulb className="text-4xl text-yellow-500" />,
      title: 'Lumi-Path Glow',
      description: 'Smart photoluminescent pavers that glow at night without electricity',
    },
    {
      icon: <FaLaptop className="text-4xl text-red-600" />,
      title: 'Digital Configurator',
      description: 'Design your own patterns online and visualize in real-time',
    },
    {
      icon: <FaShieldAlt className="text-4xl text-yellow-500" />,
      title: 'Certified Durability',
      description: 'High-strength concrete exceeding IS Standards',
    },
  ];

  const products = [
    {
      name: 'Eco-Core Series',
      image: 'https://images.unsplash.com/photo-1757585920868-f75d1f7c8179?q=80&w=1074&auto=format&fit=crop',
      description: 'Sustainable, carbon-negative pavers',
    },
    {
      name: 'Lumi-Path Glow',
      image: 'https://hub.countymaterials.com/hubfs/Imported_Blog_Media/2021_CMC_LS_glowpath_cmyk_2_432d4cdc2211ddf5e7f1acead5386380.jpg',
      description: 'Zero-energy night lighting blocks',
    },
    {
      name: 'Permeable Aqua-Flow',
      image: 'https://www.roadstone.ie/sites/default/files/styles/slide/public/2022-06/Aqua-Riven-1920-e1599484339250-1-1080x800.jpg?itok=M31yL88ep',
      description: 'Flood-control drainage solutions',
    },
    {
      name: 'Custom 3D Patterns',
      image: 'https://almanaratain.sa/wp-content/uploads/2018/04/3d_paving.jpg',
      description: 'Designed by you, built by Paverwala',
    },
  ];

  const stats = [
    { number: '500k+', label: 'Sq. Ft. Covered' },
    { number: '40%', label: 'CO2 Saved' },
    { number: '50+', label: 'Smart Patterns' },
    { number: 'D2C', label: 'Factory Direct' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1170&auto=format&fit=crop"
            alt="Paver Blocks Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-red-900/60" />

          {/* Animated Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#ffffff" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-semibold">The Future of Hardscaping</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Digitizing Hardscaping with
                <br />
                <span className="bg-gradient-to-r from-red-500 via-yellow-500 to-red-600 text-transparent bg-clip-text">
                  Paverwala
                </span>
              </h1>

              <p className="text-xl text-gray-200 mb-8 leading-relaxed max-w-xl">
                India's first Direct-to-Consumer marketplace for <strong>Carbon-Negative</strong> and <strong>Glow-in-the-Dark</strong> smart blocks. Design your dream space online.
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-3 mb-8">
                {['Sustainable', 'Glow-Tech', 'AR Ready'].map((feature, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    ✓ {feature}
                  </motion.span>
                ))}
              </div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/customize"
                  className="group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-4 rounded-full font-bold inline-flex items-center space-x-2 transition-all transform hover:scale-105 shadow-lg shadow-red-500/50"
                >
                  <span>Design Your Pattern</span>
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/products"
                  className="bg-white/10 backdrop-blur-md border-2 border-white/30 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold inline-flex items-center space-x-2 transition-all"
                >
                  <span>View Glow Series</span>
                </Link>
                <a
                  href="https://wa.me/9667736777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold flex items-center space-x-2 transition-all transform hover:scale-105 shadow-lg shadow-green-500/50"
                >
                  <FaWhatsapp className="text-xl" />
                  <span>Get Quote</span>
                </a>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20"
              >
                {[
                  { value: '100%', label: 'D2C' },
                  { value: 'Eco', label: 'Certified' },
                  { value: '10yr', label: 'Warranty' },
                ].map((stat, idx) => (
                  <div key={idx}>
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-300">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                {/* Main Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="relative rounded-3xl overflow-hidden shadow-2xl"
                >
                  <img
                    src="https://images.unsplash.com/photo-1757585920868-f75d1f7c8179?q=80&w=1074&auto=format&fit=crop"
                    alt="Premium Paver Blocks"
                    className="w-full h-[600px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Floating Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-3">
                        <FaLeaf className="text-3xl text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-lg text-gray-900">Eco-Core Certified</div>
                        <div className="text-sm text-gray-600">Carbon Negative Production</div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Small Floating Images */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 }}
                  className="absolute -top-6 -right-6 w-40 h-40 rounded-2xl overflow-hidden shadow-xl border-4 border-white animate-float"
                >
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1170&auto=format&fit=crop"
                    alt="Paver Design"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 }}
                  className="absolute -bottom-6 -left-6 w-40 h-40 rounded-2xl overflow-hidden shadow-xl border-4 border-white"
                  style={{ animationDelay: '1s' }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1053&auto=format&fit=crop"
                    alt="Cobblestone"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="flex flex-col items-center text-white">
            <span className="text-sm mb-2 font-medium">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
            >
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="gradient-text">Paverwala</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine sustainable innovation, smart technology, and factory-direct pricing.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card text-center group hover:shadow-2xl"
              >
                <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 pattern-bg">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Innovation</h2>
            <p className="text-xl text-gray-600">From carbon-negative to glow-in-the-dark, explore the future.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden group cursor-pointer"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-red-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600">{product.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products" className="btn-primary inline-flex items-center space-x-2">
              <span>View All Collections</span>
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-red-600 to-red-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-red-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Pave the Future?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Get an instant quote or use our Augmented Reality tool to visualize your space.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="btn-primary inline-flex items-center space-x-2">
                <span>Contact Us</span>
                <FaArrowRight />
              </Link>
              <a
                href="https://wa.me/9667736777"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-semibold flex items-center space-x-2 transition-all"
              >
                <FaWhatsapp className="text-xl" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

