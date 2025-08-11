import { FaCalendarAlt, FaUser, FaTags, FaSearch, FaArrowRight } from 'react-icons/fa';
import { useState } from 'react';
import Footer from '../components/Footer';
const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Securing Your MERN Stack Applications",
      excerpt: "Learn the best practices for implementing authentication and authorization in your MERN applications.",
      author: "Samira Khan",
      date: "May 15, 2023",
      tags: ["Security", "MERN", "Authentication"],
      image: "/images/7security.jpg",
      readTime: "8 min read"
    },
    {
      id: 2,
      title: "Performance Optimization in React",
      excerpt: "Discover techniques to improve your React application's performance by 300% or more.",
      author: "Alex Johnson",
      date: "April 28, 2023",
      tags: ["React", "Performance", "Frontend"],
      image: "/images/8performance.jpg",
      readTime: "6 min read"
    },
    {
      id: 3,
      title: "Node.js Best Practices for 2023",
      excerpt: "Explore the latest patterns and practices for building scalable Node.js backends.",
      author: "James Wilson",
      date: "April 10, 2023",
      tags: ["Node.js", "Backend", "Best Practices"],
      image: "/images/9performance.jpg",
      readTime: "10 min read"
    },
    {
      id: 4,
      title: "MongoDB Schema Design Patterns",
      excerpt: "Advanced techniques for designing efficient MongoDB schemas for complex applications.",
      author: "Alex Johnson",
      date: "March 22, 2023",
      tags: ["MongoDB", "Database", "NoSQL"],
      image: "/images/11database.jpg",
      readTime: "7 min read"
    },
    {
      id: 5,
      title: "Implementing CI/CD for MERN Apps",
      excerpt: "Step-by-step guide to setting up continuous integration and deployment pipelines.",
      author: "Samira Khan",
      date: "March 5, 2023",
      tags: ["DevOps", "CI/CD", "Deployment"],
      image: "/images/ci.jpg",
      readTime: "9 min read"
    },
    {
      id: 6,
      title: "State Management in Modern React",
      excerpt: "Comparing Redux, Context API, and newer solutions like Zustand and Jotai.",
      author: "James Wilson",
      date: "February 18, 2023",
      tags: ["React", "State Management", "Frontend"],
      image: "/images/2inventory.jpg",
      readTime: "11 min read"
    }
  ];

  const categories = [
    "All",
    "Security",
    "React",
    "Node.js",
    "MongoDB",
    "DevOps",
    "Best Practices"
  ];

  const popularTags = [
    "MERN Stack",
    "Authentication",
    "Performance",
    "Database",
    "Deployment",
    "Frontend",
    "Backend"
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === "All" || post.tags.includes(activeCategory);
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
    <div className="min-h-screen bg-gray-50 mt-23">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            WakeUpIT <span className="text-blue-200">Blog</span>
          </h1>
          <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
            Insights, tutorials, and best practices for MERN stack development
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Search */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Search</h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <FaSearch className="absolute right-3 top-3 text-gray-400" />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Categories</h3>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => setActiveCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-md transition ${activeCategory === category ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Tags */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <span 
                    key={tag}
                    className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full hover:bg-blue-100 hover:text-blue-600 transition cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Blog Posts */}
          <div className="lg:col-span-3">
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredPosts.map((post) => (
                  <article key={post.id} className="bg-white rounded-xl shadow-md hover:shadow-lg overflow-hidden transition-all">
                    <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                    <div className="p-6">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {post.tags.map((tag) => (
                          <span key={tag} className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h2 className="text-xl font-bold text-gray-800 mb-2">{post.title}</h2>
                      <p className="text-gray-600 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <span className="flex items-center">
                          <FaUser className="mr-1" /> {post.author}
                        </span>
                        <span className="flex items-center">
                          <FaCalendarAlt className="mr-1" /> {post.date}
                        </span>
                        <span>{post.readTime}</span>
                      </div>
                      <a 
                        href={`/blog/${post.id}`} 
                        className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
                      >
                        Read More <FaArrowRight />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <h3 className="text-xl font-medium text-gray-700 mb-2">No articles found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
                <button 
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Clear filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {filteredPosts.length > 0 && (
              <div className="mt-12 flex justify-center">
                <nav className="flex items-center gap-2">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">1</button>
                  <button className="px-4 py-2 bg-white text-gray-700 hover:bg-gray-100 rounded-lg">2</button>
                  <button className="px-4 py-2 bg-white text-gray-700 hover:bg-gray-100 rounded-lg">3</button>
                  <span className="px-2">...</span>
                  <button className="px-4 py-2 bg-white text-gray-700 hover:bg-gray-100 rounded-lg">Next</button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Stay Updated</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest MERN stack tutorials and company updates.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:outline-none"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>

    {/* Footer */}
    <Footer />
    </>
  );
};

export default Blog;