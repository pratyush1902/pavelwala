'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCalendar, FaUser, FaClock, FaArrowLeft, FaWhatsapp, FaShare } from 'react-icons/fa';

export default function BlogPostPage() {
  const post = {
    title: 'Choosing the Right Paver Blocks for Your Project',
    author: 'Rajesh Kumar',
    date: 'December 15, 2024',
    readTime: '5 min read',
    category: 'Guide',
  };

  const relatedPosts = [
    {
      title: 'Essential Maintenance Tips',
      slug: 'maintenance-tips-paver-blocks',
    },
    {
      title: 'Design Trends for 2024',
      slug: 'design-trends-2024',
    },
    {
      title: 'Installation Best Practices',
      slug: 'installation-best-practices',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-8">
        <Link
          href="/blog"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
        >
          <FaArrowLeft />
          <span>Back to Blog</span>
        </Link>
      </div>

      {/* Article Header */}
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="inline-block bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
            {post.category}
          </span>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <FaUser />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaCalendar />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaClock />
              <span>{post.readTime}</span>
            </div>
            <button className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-semibold ml-auto">
              <FaShare />
              <span>Share</span>
            </button>
          </div>

          {/* Featured Image */}
          <div className="bg-gradient-to-br from-red-100 to-yellow-100 rounded-3xl h-96 flex items-center justify-center text-9xl mb-12">
            📚
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Selecting the right paver blocks for your project is crucial for achieving both aesthetic appeal and functional durability. With numerous options available in terms of materials, colors, sizes, and patterns, making an informed decision can significantly impact your project's success.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">Understanding Your Project Needs</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Before diving into the selection process, it's essential to understand your specific project requirements. Consider factors such as the intended use (residential driveway, commercial parking, garden pathway), expected traffic load, climate conditions, and overall aesthetic vision.
            </p>

            <h3 className="text-2xl font-bold mt-10 mb-4">1. Traffic Load Considerations</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Different paver blocks are designed to withstand varying levels of traffic. For driveways and parking areas that will support vehicles, you'll need blocks with higher compressive strength (typically 40-50 MPa). For pedestrian pathways and patios, standard strength blocks (25-35 MPa) are usually sufficient.
            </p>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 my-8 rounded-r-lg">
              <p className="font-semibold text-red-900 mb-2">💡 Pro Tip:</p>
              <p className="text-gray-700">
                Always choose paver blocks with a compressive strength rating that exceeds your actual requirements by at least 20% to ensure longevity and safety.
              </p>
            </div>

            <h3 className="text-2xl font-bold mt-10 mb-4">2. Color and Aesthetic Selection</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              The color of your paver blocks should complement your existing architecture and landscape design. Popular choices include:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700">
              <li><strong>Red/Terracotta:</strong> Classic look, ideal for traditional designs</li>
              <li><strong>Charcoal/Black:</strong> Modern, sophisticated appearance</li>
              <li><strong>Grey:</strong> Versatile and contemporary</li>
              <li><strong>Yellow/Sandstone:</strong> Warm, inviting feel</li>
              <li><strong>Multi-color blends:</strong> Creates visual interest and hides stains</li>
            </ul>

            <h3 className="text-2xl font-bold mt-10 mb-4">3. Size and Pattern Options</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Standard sizes include 200x100mm, 250x125mm, and 300x150mm, but custom sizes are available. Popular patterns include:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700">
              <li><strong>Herringbone:</strong> Excellent for high-traffic areas due to interlocking strength</li>
              <li><strong>Basket Weave:</strong> Traditional pattern with visual appeal</li>
              <li><strong>Running Bond:</strong> Simple, cost-effective installation</li>
              <li><strong>Circular/Radial:</strong> Decorative focal points</li>
            </ul>

            <h2 className="text-3xl font-bold mt-12 mb-6">Material Quality Factors</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Quality paver blocks should meet IS standards and demonstrate:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700">
              <li>Low water absorption rate (less than 6%)</li>
              <li>High compressive strength</li>
              <li>Uniform dimensions and color consistency</li>
              <li>Smooth, chip-free edges</li>
              <li>Proper curing (minimum 28 days)</li>
            </ul>

            <h2 className="text-3xl font-bold mt-12 mb-6">Budget Considerations</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              While it's tempting to choose the cheapest option, investing in quality paver blocks pays off in the long run. Consider:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700">
              <li>Initial cost vs. lifetime value</li>
              <li>Maintenance requirements</li>
              <li>Replacement frequency</li>
              <li>Installation costs (some patterns are more labor-intensive)</li>
            </ul>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 my-8 rounded-r-lg">
              <p className="font-semibold text-yellow-900 mb-2">⚠️ Important Note:</p>
              <p className="text-gray-700">
                Cheaper paver blocks often have lower quality control, leading to dimensional inconsistencies and reduced durability. Always verify certifications and request test reports.
              </p>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-6">Environmental Considerations</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Consider eco-friendly options like permeable paver blocks that allow water drainage, reducing runoff and replenishing groundwater. These are particularly beneficial for:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700">
              <li>Sustainable construction projects</li>
              <li>Areas with drainage issues</li>
              <li>LEED certification requirements</li>
              <li>Environmentally conscious developments</li>
            </ul>

            <h2 className="text-3xl font-bold mt-12 mb-6">Making the Final Decision</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              To make the best choice for your project:
            </p>
            <ol className="list-decimal pl-6 mb-6 space-y-2 text-gray-700">
              <li>Request samples and test them in your actual site conditions</li>
              <li>Consult with experienced suppliers who can provide technical advice</li>
              <li>Review warranty terms and after-sales support</li>
              <li>Consider local climate and weather patterns</li>
              <li>Get multiple quotes for comparison</li>
            </ol>

            <div className="bg-gradient-to-br from-red-600 to-red-800 text-white rounded-2xl p-8 my-12 text-center">
              <h3 className="text-2xl font-bold mb-4">Need Help Choosing?</h3>
              <p className="mb-6">
                Our experts are here to guide you through the selection process and ensure you get the perfect paver blocks for your project.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/contact" className="bg-white text-red-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                  Contact Us
                </Link>
                <a
                  href="https://wa.me/9667736777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-full font-semibold flex items-center space-x-2 transition-colors"
                >
                  <FaWhatsapp />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-6">Conclusion</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Choosing the right paver blocks requires careful consideration of multiple factors including traffic load, aesthetics, budget, and environmental impact. By understanding these elements and working with reputable suppliers, you can ensure your project achieves both beauty and durability for years to come.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Remember, quality paver blocks are an investment in your property's value and functionality. Take the time to make an informed decision, and don't hesitate to seek professional guidance when needed.
            </p>
          </div>

          {/* Author Bio */}
          <div className="mt-12 glass rounded-2xl p-8 flex items-center space-x-6">
            <div className="text-6xl">👨‍💼</div>
            <div>
              <h3 className="text-xl font-bold mb-2">About the Author</h3>
              <p className="font-semibold text-red-600 mb-2">Rajesh Kumar</p>
              <p className="text-gray-600">
                With over 25 years of experience in the construction materials industry, Rajesh specializes in helping clients select the perfect paving solutions for their projects.
              </p>
            </div>
          </div>

          {/* Related Posts */}
          <div className="mt-16">
            <h3 className="text-3xl font-bold mb-8">Related Articles</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost, index) => (
                <Link
                  key={index}
                  href={`/blog/${relatedPost.slug}`}
                  className="card group hover:shadow-xl"
                >
                  <h4 className="font-bold group-hover:text-red-600 transition-colors">
                    {relatedPost.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
