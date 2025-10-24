import React, { useState } from 'react';
import { 
  BookOpen, 
  Video, 
  Download, 
  Users, 
  Calendar,
  Search,
  Filter,
  Star,
  Clock,
  Globe,
  FileText,
  Play,
  ExternalLink,
  Bookmark,
  Share2
} from 'lucide-react';

const Resources = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Resources', count: 156 },
    { id: 'guides', name: 'Guides & Manuals', count: 45 },
    { id: 'videos', name: 'Video Tutorials', count: 38 },
    { id: 'tools', name: 'Digital Tools', count: 23 },
    { id: 'research', name: 'Research Papers', count: 32 },
    { id: 'webinars', name: 'Webinars', count: 18 }
  ];

  const resources = [
    {
      id: 1,
      title: "Complete Guide to Precision Agriculture",
      category: "guides",
      type: "PDF Guide",
      description: "Comprehensive 120-page manual covering GPS systems, soil mapping, yield monitoring, and variable rate technology implementation.",
      author: "Dr. Sarah Johnson",
      rating: 4.8,
      downloads: 1247,
      duration: "2-3 hours",
      tags: ["precision agriculture", "GPS", "soil mapping", "yield monitoring"],
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300",
      featured: true
    },
    {
      id: 2,
      title: "Hydroponic Farming Masterclass",
      category: "videos",
      type: "Video Course",
      description: "Step-by-step video series teaching hydroponic system design, nutrient management, and crop selection for optimal yields.",
      author: "Mike Chen",
      rating: 4.9,
      downloads: 892,
      duration: "6 hours",
      tags: ["hydroponics", "nutrient management", "system design", "crop selection"],
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300",
      featured: true
    },
    {
      id: 3,
      title: "Soil Health Assessment Tool",
      category: "tools",
      type: "Digital Tool",
      description: "Interactive web application for analyzing soil samples, providing recommendations for amendments and crop selection.",
      author: "AgriTech Solutions",
      rating: 4.6,
      downloads: 2156,
      duration: "15 minutes",
      tags: ["soil health", "soil testing", "amendments", "crop selection"],
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300",
      featured: false
    },
    {
      id: 4,
      title: "Organic Pest Management Strategies",
      category: "guides",
      type: "PDF Guide",
      description: "Detailed guide on natural pest control methods, beneficial insect introduction, and organic pesticide alternatives.",
      author: "Dr. Maria Rodriguez",
      rating: 4.7,
      downloads: 1567,
      duration: "1-2 hours",
      tags: ["pest management", "organic farming", "beneficial insects", "natural pesticides"],
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300",
      featured: false
    },
    {
      id: 5,
      title: "Climate-Smart Agriculture Webinar",
      category: "webinars",
      type: "Live Webinar",
      description: "Expert panel discussion on adapting farming practices to climate change, featuring case studies from around the world.",
      author: "Global Agriculture Institute",
      rating: 4.5,
      downloads: 743,
      duration: "90 minutes",
      tags: ["climate change", "adaptation", "sustainability", "case studies"],
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300",
      featured: false
    },
    {
      id: 6,
      title: "Drone Technology in Agriculture",
      category: "videos",
      type: "Video Tutorial",
      description: "Comprehensive tutorial on drone selection, flight planning, data collection, and analysis for agricultural applications.",
      author: "Drone Farming Academy",
      rating: 4.8,
      downloads: 1123,
      duration: "3 hours",
      tags: ["drones", "aerial imaging", "data collection", "flight planning"],
      image: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=300",
      featured: false
    },
    {
      id: 7,
      title: "Market Analysis: Organic Produce Demand",
      category: "research",
      type: "Research Report",
      description: "In-depth analysis of consumer demand for organic produce, market trends, and pricing strategies for farmers.",
      author: "Agricultural Economics Institute",
      rating: 4.4,
      downloads: 678,
      duration: "45 minutes",
      tags: ["market analysis", "organic produce", "consumer demand", "pricing"],
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=300",
      featured: false
    },
    {
      id: 8,
      title: "Farm Financial Planning Calculator",
      category: "tools",
      type: "Digital Tool",
      description: "Excel-based financial planning tool for crop planning, cost analysis, and profit projections.",
      author: "Farm Financial Services",
      rating: 4.7,
      downloads: 1892,
      duration: "30 minutes",
      tags: ["financial planning", "crop planning", "cost analysis", "profit projections"],
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300",
      featured: false
    }
  ];

  const upcomingEvents = [
    {
      title: "Sustainable Farming Workshop",
      date: "January 15, 2025",
      time: "2:00 PM EST",
      type: "Workshop",
      speaker: "Dr. Emily Watson"
    },
    {
      title: "AI in Agriculture Summit",
      date: "January 22, 2025",
      time: "10:00 AM EST",
      type: "Conference",
      speaker: "Tech Agriculture Consortium"
    },
    {
      title: "Organic Certification Q&A",
      date: "January 28, 2025",
      time: "7:00 PM EST",
      type: "Webinar",
      speaker: "USDA Organic Program"
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'guides': return <FileText className="w-5 h-5" />;
      case 'videos': return <Play className="w-5 h-5" />;
      case 'tools': return <Globe className="w-5 h-5" />;
      case 'research': return <BookOpen className="w-5 h-5" />;
      case 'webinars': return <Video className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'PDF Guide': return 'bg-red-100 text-red-800';
      case 'Video Course': return 'bg-blue-100 text-blue-800';
      case 'Digital Tool': return 'bg-green-100 text-green-800';
      case 'Live Webinar': return 'bg-purple-100 text-purple-800';
      case 'Research Report': return 'bg-yellow-100 text-yellow-800';
      case 'Video Tutorial': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Agricultural Resources Hub</h1>
          <p>Access comprehensive guides, tools, and learning materials to enhance your farming knowledge and skills</p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="bg-white border-b py-6">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center space-x-4">
              <Filter className="w-5 h-5 text-gray-600" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name} ({category.count})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      {filteredResources.filter(r => r.featured).length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="section-title">Featured Resources</h2>
            <p className="section-subtitle">
              Hand-picked resources that our community finds most valuable
            </p>
            
            <div className="grid grid-2 gap-6">
              {filteredResources.filter(r => r.featured).map((resource) => (
                <div key={resource.id} className="card border-2 border-green-200">
                  <div className="flex space-x-4">
                    <img 
                      src={resource.image} 
                      alt={resource.title}
                      className="w-32 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(resource.type)}`}>
                          {resource.type}
                        </span>
                        <span className="text-sm text-gray-500">{resource.duration}</span>
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{resource.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{resource.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-400 mr-1" />
                            {resource.rating}
                          </span>
                          <span>{resource.downloads} downloads</span>
                        </div>
                        <button className="btn">Access Resource</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Resources */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">All Resources</h2>
          <p className="section-subtitle">
            Browse our complete collection of agricultural resources and tools
          </p>
          
          <div className="grid grid-2 gap-6">
            {filteredResources.map((resource) => (
              <div key={resource.id} className="card">
                <div className="flex space-x-4">
                  <img 
                    src={resource.image} 
                    alt={resource.title}
                    className="w-32 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(resource.type)}`}>
                        {resource.type}
                      </span>
                      <span className="text-sm text-gray-500">{resource.duration}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{resource.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{resource.description}</p>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 mr-1" />
                          {resource.rating}
                        </span>
                        <span>{resource.downloads} downloads</span>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600">
                          <Bookmark className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">By {resource.author}</span>
                      <button className="btn">Access Resource</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section bg-gray-50">
        <div className="container">
          <h2 className="section-title">Upcoming Events</h2>
          <p className="section-subtitle">
            Join our live events and webinars to learn from agricultural experts
          </p>
          
          <div className="grid grid-3">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="card">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                    <Calendar className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <p className="flex items-center justify-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      {event.date}
                    </p>
                    <p className="flex items-center justify-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {event.time}
                    </p>
                    <p className="flex items-center justify-center">
                      <Users className="w-4 h-4 mr-2" />
                      {event.speaker}
                    </p>
                  </div>
                  <button className="btn w-full">Register Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resource Categories */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-subtitle">
            Find resources organized by topic and type
          </p>
          
          <div className="grid grid-3">
            {categories.filter(cat => cat.id !== 'all').map((category) => (
              <div key={category.id} className="resource-category">
                <div className="resource-icon">
                  {getCategoryIcon(category.id)}
                </div>
                <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                <p className="text-gray-600 mb-3">{category.count} resources</p>
                <button className="btn btn-secondary">Browse Category</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section bg-green-600 text-white">
        <div className="container text-center">
          <h2 className="section-title text-white">Need Help Finding Resources?</h2>
          <p className="section-subtitle text-green-100">
            Our team can help you find the perfect resources for your specific farming needs
          </p>
          <div className="space-x-4">
            <button className="btn bg-white text-green-600 hover:bg-gray-100">Get Personalized Recommendations</button>
            <button className="btn btn-secondary border-white text-white hover:bg-white hover:text-green-600">
              Contact Support
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
