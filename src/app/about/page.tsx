'use client';

import { motion } from 'framer-motion';
import { FaAward, FaUsers, FaLeaf, FaShieldAlt, FaLightbulb, FaLaptopCode, FaRecycle } from 'react-icons/fa';

export default function AboutPage() {
  const values = [
    {
      icon: <FaRecycle className="text-5xl text-green-600" />,
      title: 'Net-Zero Commitment',
      description: 'We don’t just build blocks; we sequester carbon. Our Eco-Core tech uses 80% recycled waste.',
    },
    {
      icon: <FaUsers className="text-5xl text-yellow-500" />,
      title: 'Direct-to-Consumer',
      description: 'No middlemen, no hidden costs. We bring the factory directly to your doorstep.',
    },
    {
      icon: <FaLightbulb className="text-5xl text-yellow-400" />,
      title: 'Smart Innovation',
      description: 'From Glow-in-the-dark paths to AR visualization, we are digitizing the stone age.',
    },
    {
      icon: <FaShieldAlt className="text-5xl text-red-600" />,
      title: 'Certified Durability',
      description: 'Our proprietary mix design exceeds IS Codes for strength and weather resistance.',
    },
  ];

  const milestones = [
    { year: '2020', event: 'The Foundation', description: 'Started as a traditional B2B manufacturing unit for cement blocks.' },
    { year: '2022', event: 'Scaling Up', description: 'Expanded capacity to 10,000 sq ft/day serving major government projects.' },
    { year: '2023', event: 'The Green Pivot', description: 'R&D breakthrough in Carbon-Negative "Eco-Core" mix design.' },

    { year: '2025', event: 'Paverwala Launch', description: 'Rebranded as India’s first D2C Smart Paver Marketplace.' },
  ];


  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 pattern-bg overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=1170&auto=format&fit=crop"
            alt="About Us"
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
              About <span className="gradient-text">Paverwala</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We are not just a factory; we are a <strong>Smart Construction Startup</strong>. We are revolutionizing the hardscaping industry by combining sustainable materials, glow-in-the-dark technology, and a seamless Direct-to-Consumer digital experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative glass rounded-3xl p-8 overflow-hidden"
            >
              <div className="absolute inset-0 opacity-10">
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1087&auto=format&fit=crop"
                  alt="Mission"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10">
                <div className="text-4xl mb-4">🌱</div>
                <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                <p className="text-gray-600 leading-relaxed">
                  To eliminate the carbon footprint of urban construction. By replacing cement with industrial waste and empowering homeowners to design online, we make sustainable building accessible, affordable, and transparent.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative glass rounded-3xl p-8 overflow-hidden"
            >
              <div className="absolute inset-0 opacity-10">
                <img
                  src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1170&auto=format&fit=crop"
                  alt="Vision"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10">
                <div className="text-4xl mb-4">🚀</div>
                <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                <p className="text-gray-600 leading-relaxed">
                  To become the "Lenskart of Construction" — the world's most trusted D2C platform for smart surfaces. We envision a future where every driveway fights climate change and lights up the night without electricity.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 pattern-bg">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">Innovation meets Sustainability</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card text-center"
              >
                <div className="mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">The Pivot Story</h2>
            <p className="text-xl text-gray-600">From Manufacturing to Tech-Startup</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start mb-8 last:mb-0"
              >
                <div className="flex-shrink-0 w-24 text-right mr-8">
                  <span className="text-2xl font-bold text-red-600">{milestone.year}</span>
                </div>
                <div className="flex-shrink-0 w-4 h-4 bg-red-600 rounded-full mt-2 mr-8"></div>
                <div className="flex-1 glass rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-2">{milestone.event}</h3>
                  <p className="text-gray-600">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-red-600 to-red-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '15+', label: 'Years of Expertise' },
              { number: '100%', label: 'D2C Transparency' },
              { number: '40%', label: 'Carbon Reduction' },
              { number: '1M+', label: 'Sq Ft Delivered' },
            ].map((stat, index) => (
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
    </div>
  );
}