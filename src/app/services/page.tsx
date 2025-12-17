'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaTruck, FaMobileAlt, FaLeaf, FaLightbulb, FaShieldAlt, FaHandshake, FaWhatsapp, FaArrowRight, FaRecycle } from 'react-icons/fa';

export default function ServicesPage() {
  const services = [
    {
      icon: <FaMobileAlt className="text-5xl text-red-600" />,
      title: 'Digital Pattern Studio',
      description: 'Use our proprietary online configurator to mix colors, shapes, and textures. Design your driveway from your phone.',
      features: [
        'Web-based pattern mixer',
        'Real-time price calculation',
        'Augmented Reality (AR) preview',
        'Save & Share designs',
        'Instant architect export',
      ],
    },
    {
      icon: <FaLeaf className="text-5xl text-green-600" />,
      title: 'Eco-Core Manufacturing',
      description: 'We manufacture carbon-negative pavers using industrial waste. Perfect for green buildings and LEED certification.',
      features: [
        'Fly-ash & Slag utilization',
        'Plastic waste recycling',
        'Carbon footprint audit',
        'Green building certification',
        'Net-zero production process',
      ],
    },
    {
      icon: <FaLightbulb className="text-5xl text-yellow-500" />,
      title: 'Smart City Solutions',
      description: 'Implementation of our "Lumi-Path" glow technology for public parks, cycling tracks, and smart city infrastructure.',
      features: [
        'Zero-energy night lighting',
        'Photoluminescent coating',
        '10+ hour glow duration',
        'Safety marking integration',
        'Smart sensor embedding (Beta)',
      ],
    },
    {
      icon: <FaTruck className="text-5xl text-red-600" />,
      title: 'Direct-to-Consumer Logistics',
      description: 'We cut out the dealers. Our automated logistics network delivers directly from factory to your project site.',
      features: [
        'Factory-direct pricing',
        'Live order tracking',
        'Automated dispatch',
        'Zero-breakage packaging',
        'Pan-India coverage',
      ],
    },
    {
      icon: <FaShieldAlt className="text-5xl text-blue-600" />,
      title: 'Quality & Lab Testing',
      description: 'Every batch is tested for compressive strength and water absorption in our NABL-accredited labs.',
      features: [
        'IS 15658:2006 compliance',
        'M30 - M50 grade testing',
        'Water absorption checks',
        'Abrasion resistance tests',
        'Digital quality reports',
      ],
    },
    {
      icon: <FaHandshake className="text-5xl text-yellow-500" />,
      title: 'B2B Partner Program',
      description: 'Dedicated portal for Architects, Contractors, and Government tenders to procure bulk orders.',
      features: [
        'Wholesale volume discounts',
        'Priority manufacturing',
        'White-label options',
        'Dedicated account manager',
        'GST compliant invoicing',
      ],
    },
  ];

  const supplyChainProcess = [
    {
      step: '1',
      title: 'Design Online',
      description: 'Select your shape, color, and "Glow" options on our web app.',
    },
    {
      step: '2',
      title: 'Instant Quote',
      description: 'AI-driven pricing engine gives you the exact cost including shipping.',
    },
    {
      step: '3',
      title: 'Green Production',
      description: 'We manufacture using our Carbon-Negative "Eco-Core" process.',
    },
    {
      step: '4',
      title: 'Quality Lab',
      description: 'Automated testing for strength and finish before packing.',
    },
    {
      step: '5',
      title: 'Tech-Logistics',
      description: 'GPS-tracked delivery directly to your site. No middlemen.',
    },
    {
      step: '6',
      title: 'Installation Guide',
      description: 'Receive digital installation manuals and AR support.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 pattern-bg overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1176&auto=format&fit=crop"
            alt="Our Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-white/85 backdrop-blur-sm" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Services by <span className="gradient-text">Paverwala</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We don't just sell blocks. We provide a complete <strong>Smart Hardscaping Ecosystem</strong>—from digital design to carbon-negative manufacturing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              The <span className="gradient-text">Future of Paving</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Technology-first solutions for modern homeowners and smart cities.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                {/* Card with gradient border effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-yellow-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent group-hover:border-red-100 h-full">
                  {/* Icon with animated background */}
                  <div className="mb-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-100 to-yellow-100 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative transform group-hover:scale-110 transition-transform duration-300 flex justify-center">
                      {service.icon}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 group-hover:text-red-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                  {/* Features with checkmarks */}
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + i * 0.05 }}
                        className="flex items-start text-sm text-gray-700"
                      >
                        <span className="flex-shrink-0 w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3 mt-0.5 font-bold text-xs">✓</span>
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Supply Chain Process */}
      <section className="py-20 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-red-50"></div>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #c8102e 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              The <span className="gradient-text">D2C Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How we deliver premium technology from our factory to your floor.
            </p>
          </motion.div>

          {/* Desktop Timeline */}
          <div className="hidden lg:block relative">
            {/* Connecting Line */}
            <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-yellow-500 to-red-600"></div>

            <div className="grid grid-cols-6 gap-4">
              {supplyChainProcess.map((process, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="relative"
                >
                  {/* Step Number Circle */}
                  <div className="relative z-10 mb-8">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                      <span className="text-white text-2xl font-bold">{process.step}</span>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <h3 className="text-lg font-bold mb-3 text-gray-900">{process.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{process.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile/Tablet Timeline */}
          <div className="lg:hidden space-y-6">
            {supplyChainProcess.map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-4"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                  {process.step}
                </div>
                <div className="flex-1 bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold mb-2">{process.title}</h3>
                  <p className="text-gray-600">{process.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-gradient-to-br from-red-600 to-red-800 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-900 rounded-full opacity-20 blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Why Go with Paverwala?
            </h2>
            <p className="text-xl text-red-100 max-w-3xl mx-auto">
              We are the only brand offering Carbon-Negative and Glow-Tech pavers in the market.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Tech-Enabled Design',
                description: 'Visualize your driveway in 3D/AR before spending a single rupee.',
                icon: '📱',
              },
              {
                title: 'Carbon Negative',
                description: 'Every 1000 sq.ft of our pavers saves approx 500kg of CO2 emissions.',
                icon: '🌱',
              },
              {
                title: 'Factory Direct Savings',
                description: 'Save 20-30% by buying directly from the manufacturer (us).',
                icon: '💰',
              },
              {
                title: 'Smart Glow Tech',
                description: 'Patented Lumi-Path technology that lights up without electricity.',
                icon: '💡',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <div className="flex items-start space-x-4">
                    <div className="text-5xl mb-2 transform group-hover:scale-110 transition-transform flex items-center justify-center flex-shrink-0">{item.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-white">{item.title}</h3>
                      <p className="text-red-100 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1170&auto=format&fit=crop"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Gradient border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-yellow-500 to-red-600 rounded-3xl blur-xl opacity-30"></div>

            <div className="relative bg-white rounded-3xl p-12 md:p-16 shadow-2xl text-center border-2 border-red-100">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring" }}
                className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-600 to-red-800 rounded-full mb-6 shadow-lg"
              >
                <FaArrowRight className="text-3xl text-white" />
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to <span className="gradient-text">Pave the Future?</span>
              </h2>
              <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                Start your journey with a free sustainability audit and AR design consultation.
              </p>

              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  href="/contact"
                  className="group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-10 py-5 rounded-full font-bold inline-flex items-center space-x-2 transition-all transform hover:scale-105 shadow-lg shadow-red-500/50"
                >
                  <span>Design Now</span>
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="https://wa.me/9667736777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-full font-bold flex items-center space-x-2 transition-all transform hover:scale-105 shadow-lg shadow-green-500/50"
                >
                  <FaWhatsapp className="text-2xl" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Trust badges */}
              <div className="mt-12 pt-8 border-t border-gray-200 flex flex-wrap justify-center gap-8 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">✓</span>
                  <span>Carbon Negative</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">✓</span>
                  <span>Direct-to-Consumer</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">✓</span>
                  <span>Lifetime Warranty</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}