// Blog.jsx
import { useState } from 'react';
import { ArrowLeft, Calendar, Clock, User, Heart, MessageCircle, Share2 } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: "Drive Business Growth with Fusion Craft Multimedia Solutions",
    excerpt: "In today's fast-paced digital world, having a strong online presence is essential for business growth.",
    content: `
      <p>In today's fast-paced digital world, having a strong online presence is essential for business growth. With the increasing importance of digital media, web design, and social media management, businesses need to adapt and find innovative ways to stand out from the competition. This is where Fusion Craft Multimedia Solutions comes in.</p>
      
      <h3>Why Digital Presence Matters</h3>
      <p>Your digital presence is often the first impression potential customers have of your business. A well-designed website, engaging social media content, and professional multimedia materials can make the difference between a customer choosing you or your competitor.</p>
      
      <h3>Our Comprehensive Approach</h3>
      <p>At Fusion Craft, we understand that every business is unique. That's why we offer customized solutions that align with your specific goals and target audience. Our team of experts works closely with you to develop strategies that drive real results.</p>
      
      <p>From stunning web designs to compelling video content, we ensure that every element of your digital presence works together to tell your brand's story effectively.</p>
      
      <h3>Getting Started</h3>
      <p>Ready to transform your business? Contact us today to discuss how our multimedia solutions can help drive your business growth to new heights.</p>
    `,
    author: "Fusion Craft Team",
    date: "Mar 3, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    views: 245,
    comments: 12,
    likes: 18
  },
  {
    id: 2,
    title: "Unlock the Power of Digital Marketing with Fusion Craft",
    excerpt: "In today's fast-paced digital world, having a strong online presence is crucial for businesses of all sizes.",
    content: `
      <p>Digital marketing has revolutionized the way businesses connect with their customers. Whether you're a small startup or an established enterprise, understanding and leveraging digital marketing strategies is crucial for sustained growth and success.</p>
      
      <h3>The Digital Marketing Landscape</h3>
      <p>The digital marketing ecosystem is vast and constantly evolving. From search engine optimization (SEO) to social media marketing, email campaigns to content creation, there are numerous channels through which businesses can reach their target audience.</p>
      
      <h3>Key Digital Marketing Strategies</h3>
      <p>Successful digital marketing isn't about using every available channel, but rather about identifying the right mix of strategies that resonate with your audience. This includes understanding your customer journey, creating valuable content, and measuring performance to continuously improve your approach.</p>
      
      <p>At Fusion Craft, we specialize in developing integrated digital marketing campaigns that deliver measurable results. Our data-driven approach ensures that every marketing dollar is invested wisely.</p>
      
      <h3>Measuring Success</h3>
      <p>One of the biggest advantages of digital marketing is the ability to track and measure performance in real-time. This allows businesses to make informed decisions and optimize their strategies for better results.</p>
    `,
    author: "Marketing Team",
    date: "Feb 28, 2024",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    views: 189,
    comments: 8,
    likes: 24
  },
  {
    id: 3,
    title: "The Art of Visual Storytelling in Modern Web Design",
    excerpt: "Visual storytelling has become a cornerstone of effective web design, creating emotional connections with users.",
    content: `
      <p>In the digital age, capturing and maintaining user attention has become increasingly challenging. Visual storytelling emerges as a powerful solution, combining compelling narratives with striking visuals to create memorable user experiences.</p>
      
      <h3>Elements of Visual Storytelling</h3>
      <p>Effective visual storytelling in web design incorporates several key elements: compelling imagery, thoughtful typography, strategic use of color, and intuitive navigation. Each element works together to guide users through your brand's narrative.</p>
      
      <h3>The Psychology Behind Visual Content</h3>
      <p>Humans are naturally drawn to visual content. Research shows that people process visual information 60,000 times faster than text. This makes visual storytelling not just aesthetically pleasing, but also highly effective for communication.</p>
      
      <p>By understanding how users interact with visual content, designers can create experiences that not only look beautiful but also drive specific actions and behaviors.</p>
      
      <h3>Best Practices for Implementation</h3>
      <p>Successful visual storytelling requires careful planning and execution. This includes understanding your audience, defining your brand narrative, and creating a cohesive visual language that supports your message.</p>
      
      <p>At Fusion Craft, we combine artistic vision with strategic thinking to create web designs that tell your story in the most compelling way possible.</p>
    `,
    author: "Design Team",
    date: "Feb 25, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    views: 312,
    comments: 15,
    likes: 31
  },
  {
    id: 4,
    title: "Social Media Strategy: Building Authentic Connections",
    excerpt: "Building genuine relationships with your audience through strategic social media management and authentic content creation.",
    content: `
      <p>Social media has transformed from a simple communication tool into a powerful business platform. Today's successful brands understand that social media isn't just about posting content—it's about building authentic relationships with their community.</p>
      
      <h3>Understanding Your Audience</h3>
      <p>The foundation of any successful social media strategy is a deep understanding of your target audience. This goes beyond demographics to include their interests, pain points, preferred content formats, and the times they're most active online.</p>
      
      <h3>Content That Resonates</h3>
      <p>Creating content that truly resonates with your audience requires a balance of value, entertainment, and authenticity. Whether it's educational posts, behind-the-scenes content, or user-generated content, each piece should serve a purpose in your overall narrative.</p>
      
      <p>The key is consistency—not just in posting frequency, but in voice, tone, and brand values. This consistency helps build trust and recognition among your followers.</p>
      
      <h3>Engagement and Community Building</h3>
      <p>Social media is inherently social. Successful brands actively engage with their community, respond to comments and messages, and participate in relevant conversations. This two-way communication is what transforms followers into loyal customers.</p>
      
      <h3>Measuring Impact</h3>
      <p>Beyond vanity metrics like follower count, successful social media strategies focus on meaningful engagement, website traffic, lead generation, and ultimately, conversions that contribute to business growth.</p>
    `,
    author: "Social Media Team",
    date: "Feb 20, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    views: 198,
    comments: 22,
    likes: 29
  }
];

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [likedPosts, setLikedPosts] = useState(new Set());

  const handleLike = (postId) => {
    const newLikedPosts = new Set(likedPosts);
    if (newLikedPosts.has(postId)) {
      newLikedPosts.delete(postId);
    } else {
      newLikedPosts.add(postId);
    }
    setLikedPosts(newLikedPosts);
  };

  const handleShare = (post) => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${post.title} - ${window.location.href}`);
      alert('Link copied to clipboard!');
    }
  };

  // If a post is selected, show the full post view
  if (selectedPost) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <button
            onClick={() => setSelectedPost(null)}
            className="flex items-center text-purple-600 hover:text-purple-800 mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to All Posts
          </button>

          {/* Article Header */}
          <article className="bg-white rounded-lg shadow-lg overflow-hidden">
            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="w-full h-64 sm:h-80 object-cover"
            />
            
            <div className="p-6 sm:p-8">
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <User className="w-4 h-4 mr-1" />
                <span className="mr-4">{selectedPost.author}</span>
                <Calendar className="w-4 h-4 mr-1" />
                <span className="mr-4">{selectedPost.date}</span>
                <Clock className="w-4 h-4 mr-1" />
                <span>{selectedPost.readTime}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                {selectedPost.title}
              </h1>

              {/* Article Content */}
              <div 
                className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: selectedPost.content }}
              />

              {/* Article Footer */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleLike(selectedPost.id)}
                    className={`flex items-center space-x-1 transition-colors ${
                      likedPosts.has(selectedPost.id)
                        ? 'text-red-500'
                        : 'text-gray-500 hover:text-red-500'
                    }`}
                  >
                    <Heart 
                      className={`w-5 h-5 ${likedPosts.has(selectedPost.id) ? 'fill-current' : ''}`} 
                    />
                    <span>{selectedPost.likes + (likedPosts.has(selectedPost.id) ? 1 : 0)}</span>
                  </button>
                  
                  <div className="flex items-center space-x-1 text-gray-500">
                    <MessageCircle className="w-5 h-5" />
                    <span>{selectedPost.comments}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleShare(selectedPost)}
                  className="flex items-center space-x-1 text-gray-500 hover:text-purple-600 transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    );
  }

  // Main blog listing view
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Blog</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Insights, tips, and stories from the world of digital media and creative solutions
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <div className="flex items-center mr-4">
                    <User className="w-4 h-4 mr-1" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center mr-4">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h2>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{post.views} views</span>
                    <span>{post.comments} comments</span>
                  </div>
                  
                  <button
                    className="text-purple-600 hover:text-purple-800 font-medium transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPost(post);
                    }}
                  >
                    Read More →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button (for future expansion) */}
        <div className="text-center mt-12">
          <button className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium">
            Load More Posts
          </button>
        </div>
      </div>
    </div>
  );
}