import { useState } from 'react';
import { Eye, ExternalLink, Calendar, Tag, Filter, Search, Grid, List, X, Clock, User, Star, Heart, Share2, Download } from 'lucide-react';

const portfolioProjects = [
  {
    id: 1,
    title: "Earth Skincare Brand",
    category: "Product Photography",
    type: "Photography",
    year: "2024",
    client: "Earth Cosmetics",
    description: "Premium skincare product photography showcasing natural ingredients and sustainable packaging with professional lighting and composition.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Photography", "Product", "Branding", "E-commerce"],
    featured: true,
    duration: "2 weeks",
    likes: 124,
    views: 1250,
    rating: 4.9,
    deliverables: ["Product Photos", "Lifestyle Shots", "E-commerce Images"],
    projectImages: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 2,
    title: "Jacques Jewelry Collection",
    category: "Brand Identity",
    type: "Branding",
    year: "2024",
    client: "Jacques Jewelry",
    description: "Elegant brand identity design for luxury jewelry collection with modern typography and sophisticated color palette that reflects premium quality.",
    image: "https://images.pexels.com/photos/6474922/pexels-photo-6474922.jpeg",
    tags: ["Branding", "Logo Design", "Luxury", "Jewelry"],
    featured: true,
    duration: "3 weeks",
    likes: 89,
    views: 856,
    rating: 4.8,
    deliverables: ["Logo Design", "Brand Guidelines", "Business Cards", "Packaging"],
    projectImages: [
      "https://images.pexels.com/photos/6474922/pexels-photo-6474922.jpeg"
    ]
  },
  {
    id: 3,
    title: "Modern Architecture Showcase",
    category: "Architectural Photography",
    type: "Photography",
    year: "2024",
    client: "Metro Architects",
    description: "Contemporary building photography highlighting architectural details and modern design elements with dramatic lighting and perspective.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Architecture", "Photography", "Commercial", "Real Estate"],
    featured: false,
    duration: "1 week",
    likes: 67,
    views: 432,
    rating: 4.7,
    deliverables: ["Exterior Photos", "Interior Shots", "Drone Photography"],
    projectImages: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1448630360428-65456885c650?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 4,
    title: "Fashion Editorial Campaign",
    category: "Fashion Photography",
    type: "Photography",
    year: "2024",
    client: "Urban Style Magazine",
    description: "High-fashion editorial photography featuring contemporary designs and creative styling with innovative lighting techniques.",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Fashion", "Editorial", "Creative", "Magazine"],
    featured: false,
    duration: "1 week",
    likes: 156,
    views: 1089,
    rating: 4.9,
    deliverables: ["Editorial Photos", "Behind-the-Scenes", "Social Media Content"],
    projectImages: [
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 5,
    title: "Tech Startup Branding",
    category: "Digital Identity",
    type: "Branding",
    year: "2023",
    client: "InnovateTech",
    description: "Complete brand identity for technology startup including logo, website design, and marketing materials with modern tech aesthetics.",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Branding", "Tech", "Startup", "Digital"],
    featured: true,
    duration: "4 weeks",
    likes: 203,
    views: 1876,
    rating: 5.0,
    deliverables: ["Brand Strategy", "Logo Design", "Website Design", "Marketing Materials"],
    projectImages: [
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 6,
    title: "Abstract Art Collection",
    category: "Creative Design",
    type: "Design",
    year: "2023",
    client: "Modern Art Gallery",
    description: "Contemporary abstract designs for gallery exhibition and promotional materials featuring bold colors and dynamic compositions.",
    image: "https://images.pexels.com/photos/212372/pexels-photo-212372.jpeg",
    tags: ["Abstract", "Art", "Gallery", "Creative"],
    featured: false,
    duration: "3 weeks",
    likes: 78,
    views: 567,
    rating: 4.6,
    deliverables: ["Artwork", "Exhibition Design", "Promotional Materials"],
    projectImages: [
      "https://images.pexels.com/photos/212372/pexels-photo-212372.jpeg",
      "https://images.unsplash.com/photo-1549490349-8643362247b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ]
  }
];

const categories = ["All", "Photography", "Branding", "Design", "Website"];
const types = ["All", "Photography", "Branding", "Design", "Website"];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [likedProjects, setLikedProjects] = useState(new Set());

  // Filter projects based on category, type, and search term
  const filteredProjects = portfolioProjects.filter(project => {
    const matchesCategory = filterCategory === "All" || project.category.includes(filterCategory);
    const matchesType = filterType === "All" || project.type === filterType;
    const matchesSearch = searchTerm === "" || 
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesType && matchesSearch;
  });

  const toggleLike = (projectId, e) => {
    e.stopPropagation();
    const newLikedProjects = new Set(likedProjects);
    if (likedProjects.has(projectId)) {
      newLikedProjects.delete(projectId);
    } else {
      newLikedProjects.add(projectId);
    }
    setLikedProjects(newLikedProjects);
  };

  // Project Detail Modal
  if (selectedProject) {
    const images = selectedProject.projectImages || [selectedProject.image];
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
        <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[95vh] overflow-hidden shadow-2xl">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="font-semibold text-gray-900">{selectedProject.rating}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Eye className="w-4 h-4" />
                <span className="text-sm">{selectedProject.views}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Heart className={`w-4 h-4 ${likedProjects.has(selectedProject.id) ? 'fill-current text-red-500' : ''}`} />
                <span className="text-sm">{selectedProject.likes}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Download className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="overflow-y-auto max-h-[calc(95vh-80px)]">
            {/* Image Gallery */}
            <div className="relative">
              <img
                src={images[currentImageIndex]}
                alt={selectedProject.title}
                className="w-full h-80 sm:h-96 object-cover"
              />
              
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex(Math.max(0, currentImageIndex - 1))}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
                    disabled={currentImageIndex === 0}
                  >
                    ←
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex(Math.min(images.length - 1, currentImageIndex + 1))}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
                    disabled={currentImageIndex === images.length - 1}
                  >
                    →
                  </button>
                  
                  {/* Image indicators */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
            
            <div className="p-6 sm:p-8">
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              {/* Title and Category */}
              <div className="mb-6">
                <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
                  {selectedProject.category}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                  {selectedProject.title}
                </h2>
              </div>
              
              {/* Project Details Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <User className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-600">Client</div>
                  <div className="font-semibold text-gray-900">{selectedProject.client}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Calendar className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-600">Year</div>
                  <div className="font-semibold text-gray-900">{selectedProject.year}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Clock className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-600">Duration</div>
                  <div className="font-semibold text-gray-900">{selectedProject.duration}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Star className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-600">Rating</div>
                  <div className="font-semibold text-gray-900">{selectedProject.rating}/5</div>
                </div>
              </div>
              
              {/* Description */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">About This Project</h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>
              
              {/* Deliverables */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Project Deliverables</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.deliverables.map((deliverable, index) => (
                    <div key={index} className="flex items-center p-3 bg-purple-50 rounded-lg">
                      <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-4 flex-shrink-0"></div>
                      <span className="text-gray-800 font-medium">{deliverable}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-8 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-semibold flex items-center justify-center shadow-lg transform hover:scale-105">
                  <ExternalLink className="w-5 h-5 mr-3" />
                  View Live Project
                </button>
                <button className="flex-1 border-2 border-purple-600 text-purple-600 py-4 px-8 rounded-xl hover:bg-purple-50 transition-all duration-300 font-semibold">
                  Similar Projects
                </button>
                <button 
                  onClick={(e) => toggleLike(selectedProject.id, e)}
                  className={`p-4 rounded-xl transition-all duration-300 ${
                    likedProjects.has(selectedProject.id) 
                      ? 'bg-red-500 text-white' 
                      : 'border-2 border-red-500 text-red-500 hover:bg-red-50'
                  }`}
                >
                  <Heart className={`w-6 h-6 ${likedProjects.has(selectedProject.id) ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Header */}
        <div className="text-center mb-16">
          <div className="inline-block p-2 bg-purple-100 rounded-full mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
              <Eye className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            Creative Portfolio
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our portfolio where you'll find a curated collection of our work spanning various 
            projects across our range of creative services.
          </p>
        </div>

        {/* Enhanced Search and Filter Bar */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search projects, tags, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-lg"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-6 py-3 text-gray-600 hover:text-purple-600 transition-colors border-2 border-gray-200 rounded-xl hover:border-purple-200"
            >
              <Filter className="w-5 h-5 mr-2" />
              Filters & Sort
            </button>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2 bg-gray-100 p-2 rounded-xl">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-3 rounded-lg transition-all ${viewMode === "grid" ? "bg-purple-600 text-white shadow-md" : "text-gray-600 hover:text-purple-600"}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-3 rounded-lg transition-all ${viewMode === "list" ? "bg-purple-600 text-white shadow-md" : "text-gray-600 hover:text-purple-600"}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Enhanced Filters */}
          {showFilters && (
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Category</label>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Type</label>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  >
                    {types.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Sort By</label>
                  <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all">
                    <option>Most Recent</option>
                    <option>Most Liked</option>
                    <option>Most Viewed</option>
                    <option>Highest Rated</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-gray-600 text-lg">
            Showing <span className="font-semibold text-purple-600">{filteredProjects.length}</span> of <span className="font-semibold">{portfolioProjects.length}</span> projects
          </p>
        </div>

        {/* Enhanced Grid View */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2 border border-gray-100"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Overlay with actions */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <div className="flex items-center space-x-3 text-white">
                        <div className="flex items-center space-x-1">
                          <Eye className="w-4 h-4" />
                          <span className="text-sm">{project.views}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className={`w-4 h-4 ${likedProjects.has(project.id) ? 'fill-current text-red-400' : ''}`} />
                          <span className="text-sm">{project.likes}</span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => toggleLike(project.id, e)}
                        className={`p-2 rounded-full transition-all ${
                          likedProjects.has(project.id) 
                            ? 'bg-red-500 text-white' 
                            : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${likedProjects.has(project.id) ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                  
                  {/* Featured badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center">
                        <Star className="w-3 h-3 mr-1 fill-current" />
                        Featured
                      </span>
                    </div>
                  )}

                  {/* Rating badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span className="text-xs font-semibold text-gray-900">{project.rating}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  {/* Category and Year */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-1" />
                      {project.year}
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors">
                    {project.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium hover:bg-purple-100 hover:text-purple-700 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">
                        +{project.tags.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  {/* Project Stats */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{project.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{project.client}</span>
                      </div>
                    </div>
                    <button className="text-purple-600 hover:text-purple-800 transition-colors p-1">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Enhanced List View */}
        {viewMode === "list" && (
          <div className="space-y-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100"
                onClick={() => setSelectedProject(project)}
              >
                <div className="flex flex-col lg:flex-row">
                  <div className="lg:w-1/3 relative group">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {project.featured && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center">
                          <Star className="w-3 h-3 mr-1 fill-current" />
                          Featured
                        </span>
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-xs font-semibold text-gray-900">{project.rating}</span>
                    </div>
                  </div>
                  
                  <div className="lg:w-2/3 p-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                        {project.category}
                      </span>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{project.year}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Eye className="w-4 h-4" />
                          <span>{project.views}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className={`w-4 h-4 ${likedProjects.has(project.id) ? 'fill-current text-red-500' : ''}`} />
                          <span>{project.likes}</span>
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 hover:text-purple-600 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-purple-100 hover:text-purple-700 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={(e) => toggleLike(project.id, e)}
                          className={`p-2 rounded-full transition-all ${
                            likedProjects.has(project.id) 
                              ? 'bg-red-500 text-white' 
                              : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${likedProjects.has(project.id) ? 'fill-current' : ''}`} />
                        </button>
                        <button className="text-purple-600 hover:text-purple-800 font-semibold transition-colors flex items-center bg-purple-50 px-4 py-2 rounded-full hover:bg-purple-100">
                          View Details
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-1" />
                      <span className="mr-4">{project.duration}</span>
                      <User className="w-4 h-4 mr-1" />
                      <span>{project.client}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Enhanced No Results */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <Search className="w-16 h-16 text-purple-400" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">No projects found</h3>
            <p className="text-gray-600 mb-8 text-lg max-w-md mx-auto">
              We couldn't find any projects matching your search criteria. Try adjusting your filters or search terms.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setFilterCategory("All");
                setFilterType("All");
              }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-semibold shadow-lg transform hover:scale-105"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Enhanced Load More */}
        {filteredProjects.length > 0 && (
          <div className="text-center mt-16">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-4 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-semibold shadow-lg transform hover:scale-105">
              Load More Projects
            </button>
            <p className="text-gray-500 mt-4">Showing {filteredProjects.length} of {portfolioProjects.length} projects</p>
          </div>
        )}
      </div>
    </div>
  );
}