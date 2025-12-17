'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCalendar, FaUser, FaClock, FaArrowRight } from 'react-icons/fa';

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      slug: 'choosing-right-paver-blocks',
      title: 'Choosing the Right Paver Blocks for Your Project',
      excerpt: 'A comprehensive guide to selecting the perfect paver blocks based on your project requirements, budget, and aesthetic preferences.',
      author: 'Rajesh Kumar',
      date: 'December 15, 2024',
      readTime: '5 min read',
      category: 'Guide',
      image: '📚',
    },
    {
      id: 2,
      slug: 'maintenance-tips-paver-blocks',
      title: 'Essential Maintenance Tips for Paver Blocks',
      excerpt: 'Learn how to maintain and care for your paver blocks to ensure they last for decades while retaining their beauty and functionality.',
      author: 'Priya Sharma',
      date: 'December 10, 2024',
      readTime: '4 min read',
      category: 'Maintenance',
      image: '🔧',
    },
    {
      id: 3,
      slug: 'sustainable-paving-solutions',
      title: 'Sustainable Paving Solutions for Modern Construction',
      excerpt: 'Explore eco-friendly paver block options and sustainable practices in the paving industry for environmentally conscious projects.',
      author: 'Amit Patel',
      date: 'December 5, 2024',
      readTime: '6 min read',
      category: 'Sustainability',
      image: '🌱',
    },
    {
      id: 4,
      slug: 'design-trends-2024',
      title: 'Top Paver Block Design Trends for 2024',
      excerpt: 'Discover the latest design trends in paver blocks including colors, patterns, and innovative installation techniques.',
      author: 'Priya Sharma',
      date: 'November 28, 2024',
      readTime: '5 min read',
      category: 'Design',
      image: '🎨',
    },
    {
      id: 5,
      slug: 'commercial-vs-residential-pavers',
      title: 'Commercial vs Residential Paver Blocks: Key Differences',
      excerpt: 'Understanding the distinctions between commercial and residential paver blocks to make informed decisions for your project.',
      author: 'Rajesh Kumar',
      date: 'November 20, 2024',
      readTime: '4 min read',
      category: 'Guide',
      image: '🏢',
    },
    {
      id: 6,
      slug: 'installation-best-practices',
      title: 'Best Practices for Paver Block Installation',
      excerpt: 'Professional tips and techniques for proper paver block installation to ensure durability and prevent common issues.',
      author: 'Amit Patel',
      date: 'November 15, 2024',
      readTime: '7 min read',
      category: 'Installation',
      image: '⚙️',
    },
  ];

  const categories = ['All', 'Guide', 'Maintenance', 'Design', 'Sustainability', 'Installation'];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 pattern-bg">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Expert insights, tips, and latest trends in paver blocks and construction industry
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl overflow-hidden grid lg:grid-cols-2 gap-8 p-8 -mt-20 relative z-10"
          >
            <div className="bg-gradient-to-br from-red-100 to-yellow-100 rounded-2xl flex items-center justify-center text-8xl">
              {blogPosts[0].image}
            </div>
            <div className="flex flex-col justify-center">
              <span className="inline-block bg-red-600 text-white px-4 py-1 rounded-full text-sm font-semibold w-fit mb-4">
                Featured Post
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {blogPosts[0].title}
              </h2>
              <p className="text-gray-600 mb-6">{blogPosts[0].excerpt}</p>
              <div className="flex items-center space-x-6 text-sm text-gray-500 mb-6">
                <div className="flex items-center space-x-2">
                  <FaUser />
                  <span>{blogPosts[0].author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaCalendar />
                  <span>{blogPosts[0].date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaClock />
                  <span>{blogPosts[0].readTime}</span>
                </div>
              </div>
              <Link
                href={`/blog/${blogPosts[0].slug}`}
                className="btn-primary inline-flex items-center space-x-2 w-fit"
              >
                <span>Read More</span>
                <FaArrowRight />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full border-2 border-gray-300 hover:border-red-600 hover:bg-red-50 transition-all font-semibold"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card group"
              >
                <div className="bg-gradient-to-br from-red-50 to-yellow-50 rounded-xl flex items-center justify-center text-6xl h-48 mb-6">
                  {post.image}
                </div>
                
                <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                  {post.category}
                </span>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-red-600 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 text-sm">{post.excerpt}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center space-x-2">
                    <FaUser />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FaClock />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-red-600 font-semibold flex items-center space-x-2 group-hover:gap-3 transition-all"
                >
                  <span>Read Article</span>
                  <FaArrowRight className="transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 pattern-bg">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
            <p className="text-xl text-gray-600 mb-8">
              Subscribe to our newsletter for the latest articles, tips, and industry insights
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 p-4 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none"
              />
              <button className="btn-primary">Subscribe</button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
