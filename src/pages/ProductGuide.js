import React, { useState } from 'react';
import { 
  BookOpen, 
  Lightbulb, 
  TrendingUp, 
  Users, 
  CheckCircle,
  ArrowRight,
  Clock,
  DollarSign,
  Target,
  FileText,
  Video,
  Download,
  Star,
  MessageCircle
} from 'lucide-react';

const ProductGuide = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const productCategories = [
    {
      name: "Organic Fertilizers",
      difficulty: "Beginner",
      time: "2-4 weeks",
      cost: "$100-500",
      description: "Create natural fertilizers from farm waste and organic materials",
      icon: <TrendingUp />
    },
    {
      name: "Bio Pesticides",
      difficulty: "Intermediate",
      time: "4-6 weeks",
      cost: "$200-800",
      description: "Develop natural pest control solutions using plant extracts",
      icon: <Target />
    },
    {
      name: "Soil Amendments",
      difficulty: "Beginner",
      time: "1-3 weeks",
      cost: "$50-300",
      description: "Improve soil health with homemade organic amendments",
      icon: <CheckCircle />
    },
    {
      name: "Seed Treatments",
      difficulty: "Advanced",
      time: "6-8 weeks",
      cost: "$500-1500",
      description: "Create seed coatings that improve germination and early growth",
      icon: <Star />
    },
    {
      name: "Compost Teas",
      difficulty: "Beginner",
      time: "1-2 weeks",
      cost: "$50-200",
      description: "Brew liquid fertilizers from compost for foliar application",
      icon: <Lightbulb />
    },
    {
      name: "Microbial Inoculants",
      difficulty: "Advanced",
      time: "8-12 weeks",
      cost: "$800-2000",
      description: "Develop beneficial microorganism cultures for soil health",
      icon: <Users />
    }
  ];

  const stepByStepGuides = [
    {
      title: "Organic Fertilizer from Farm Waste",
      category: "Organic Fertilizers",
      difficulty: "Beginner",
      time: "3 weeks",
      materials: [
        "Farm waste (crop residues, animal manure)",
        "Green materials (grass clippings, kitchen scraps)",
        "Brown materials (dry leaves, straw)",
        "Water",
        "Compost bin or pile"
      ],
      steps: [
        {
          step: 1,
          title: "Collect Materials",
          description: "Gather farm waste, green materials, and brown materials in the right proportions (2:1:1 ratio)",
          tips: "Ensure materials are free from pesticides and chemicals"
        },
        {
          step: 2,
          title: "Create Compost Pile",
          description: "Layer materials in a compost bin, alternating between green and brown materials",
          tips: "Keep the pile moist but not soggy"
        },
        {
          step: 3,
          title: "Monitor and Turn",
          description: "Turn the pile every 3-5 days to aerate and speed up decomposition",
          tips: "The pile should reach 130-160°F for optimal composting"
        },
        {
          step: 4,
          title: "Harvest and Apply",
          description: "After 3 weeks, harvest the finished compost and apply to crops",
          tips: "Apply 1-2 inches of compost around plants"
        }
      ],
      benefits: [
        "Reduces farm waste disposal costs",
        "Improves soil structure and fertility",
        "Provides slow-release nutrients",
        "Environmentally sustainable"
      ],
      costBreakdown: {
        materials: "$50-100",
        equipment: "$0-50",
        labor: "$100-200",
        total: "$150-350"
      }
    },
    {
      title: "Neem-Based Bio Pesticide",
      category: "Bio Pesticides",
      difficulty: "Intermediate",
      time: "5 weeks",
      materials: [
        "Fresh neem leaves or neem oil",
        "Garlic cloves",
        "Chili peppers",
        "Water",
        "Soap (natural)",
        "Spray bottle"
      ],
      steps: [
        {
          step: 1,
          title: "Prepare Neem Extract",
          description: "Crush fresh neem leaves or mix neem oil with water (1:10 ratio)",
          tips: "Use fresh leaves for better effectiveness"
        },
        {
          step: 2,
          title: "Create Garlic-Chili Mixture",
          description: "Blend garlic and chili peppers with water, then strain the mixture",
          tips: "Wear gloves when handling chili peppers"
        },
        {
          step: 3,
          title: "Combine Solutions",
          description: "Mix neem extract with garlic-chili mixture and add natural soap",
          tips: "Soap helps the solution stick to plant surfaces"
        },
        {
          step: 4,
          title: "Test and Apply",
          description: "Test on a small area first, then apply to affected crops",
          tips: "Apply early morning or evening for best results"
        }
      ],
      benefits: [
        "Effective against multiple pests",
        "Safe for beneficial insects",
        "No chemical residues",
        "Cost-effective pest control"
      ],
      costBreakdown: {
        materials: "$100-200",
        equipment: "$50-100",
        labor: "$150-250",
        total: "$300-550"
      }
    }
  ];

  const resources = [
    {
      title: "Complete Product Development Guide",
      type: "PDF Guide",
      description: "Comprehensive 50-page guide covering all aspects of agricultural product development",
      icon: <FileText />,
      download: "Download Guide"
    },
    {
      title: "Video Tutorial Series",
      type: "Video Course",
      description: "Step-by-step video tutorials for creating organic fertilizers and bio pesticides",
      icon: <Video />,
      download: "Watch Videos"
    },
    {
      title: "Product Testing Protocols",
      type: "Testing Guide",
      description: "Standardized testing methods to ensure product quality and effectiveness",
      icon: <CheckCircle />,
      download: "Get Protocols"
    },
    {
      title: "Market Analysis Report",
      type: "Research",
      description: "Market research on demand for organic agricultural products",
      icon: <TrendingUp />,
      download: "Download Report"
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BookOpen /> },
    { id: 'guides', label: 'Step-by-Step Guides', icon: <CheckCircle /> },
    { id: 'resources', label: 'Resources', icon: <Download /> },
    { id: 'community', label: 'Community', icon: <Users /> }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Product Creation Guide</h1>
          <p>Learn how to create innovative agricultural products that can improve your farming operations and generate additional income</p>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="bg-white border-b">
        <div className="container">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-green-600 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div>
          {/* Product Categories */}
          <section className="section">
            <div className="container">
              <h2 className="section-title">Product Categories</h2>
              <p className="section-subtitle">
                Choose from various agricultural product categories based on your expertise and resources
              </p>
              
              <div className="grid grid-3">
                {productCategories.map((category, index) => (
                  <div key={index} className="card">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4 text-green-600">
                        {category.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{category.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          category.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                          category.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {category.difficulty}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    
                    <div className="grid grid-2 gap-3 mb-4">
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="text-xs text-gray-600">Time</div>
                        <div className="text-sm font-medium">{category.time}</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="text-xs text-gray-600">Cost</div>
                        <div className="text-sm font-medium">{category.cost}</div>
                      </div>
                    </div>
                    
                    <button className="btn w-full">Learn More</button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Getting Started */}
          <section className="section bg-gray-50">
            <div className="container">
              <h2 className="section-title">Getting Started</h2>
              <p className="section-subtitle">
                Follow these steps to begin creating your own agricultural products
              </p>
              
              <div className="grid grid-3">
                <div className="step-card card">
                  <div className="step-number">1</div>
                  <h3 className="text-xl font-semibold mb-3">Choose Your Product</h3>
                  <p className="text-gray-600">Select a product category that matches your skills and available resources</p>
                </div>
                <div className="step-card card">
                  <div className="step-number">2</div>
                  <h3 className="text-xl font-semibold mb-3">Gather Materials</h3>
                  <p className="text-gray-600">Collect all necessary materials and equipment for your chosen product</p>
                </div>
                <div className="step-card card">
                  <div className="step-number">3</div>
                  <h3 className="text-xl font-semibold mb-3">Follow the Guide</h3>
                  <p className="text-gray-600">Use our detailed step-by-step guides to create your product</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'guides' && (
        <div>
          <section className="section">
            <div className="container">
              <h2 className="section-title">Step-by-Step Product Guides</h2>
              <p className="section-subtitle">
                Detailed instructions for creating various agricultural products
              </p>
              
              <div className="space-y-8">
                {stepByStepGuides.map((guide, index) => (
                  <div key={index} className="card">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-semibold mb-2">{guide.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                            {guide.category}
                          </span>
                          <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {guide.time}
                          </span>
                          <span className="flex items-center">
                            <DollarSign className="w-4 h-4 mr-1" />
                            {guide.cost}
                          </span>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        guide.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                        guide.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {guide.difficulty}
                      </span>
                    </div>

                    <div className="grid grid-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-lg mb-3">Materials Needed</h4>
                        <ul className="space-y-2">
                          {guide.materials.map((material, idx) => (
                            <li key={idx} className="flex items-center text-gray-600">
                              <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                              {material}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-lg mb-3">Cost Breakdown</h4>
                        <div className="space-y-2">
                          {Object.entries(guide.costBreakdown).map(([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <span className="text-gray-600 capitalize">{key}:</span>
                              <span className="font-medium">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-8">
                      <h4 className="font-semibold text-lg mb-4">Step-by-Step Process</h4>
                      <div className="space-y-4">
                        {guide.steps.map((step) => (
                          <div key={step.step} className="flex space-x-4">
                            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                              {step.step}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-semibold mb-1">{step.title}</h5>
                              <p className="text-gray-600 mb-2">{step.description}</p>
                              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3">
                                <p className="text-sm text-yellow-800">
                                  <strong>Pro Tip:</strong> {step.tips}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 p-4 bg-green-50 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-3">Key Benefits</h4>
                      <div className="grid grid-2 gap-2">
                        {guide.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center text-green-700">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            {benefit}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'resources' && (
        <div>
          <section className="section">
            <div className="container">
              <h2 className="section-title">Product Development Resources</h2>
              <p className="section-subtitle">
                Access comprehensive resources to help you create successful agricultural products
              </p>
              
              <div className="grid grid-2">
                {resources.map((resource, index) => (
                  <div key={index} className="card">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                        {resource.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">{resource.title}</h3>
                        <span className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm mb-2">
                          {resource.type}
                        </span>
                        <p className="text-gray-600 mb-4">{resource.description}</p>
                        <button className="btn btn-secondary">{resource.download}</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'community' && (
        <div>
          <section className="section">
            <div className="container">
              <h2 className="section-title">Product Development Community</h2>
              <p className="section-subtitle">
                Connect with other farmers and share your product development experiences
              </p>
              
              <div className="grid grid-2">
                <div className="card">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                      <MessageCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Discussion Forum</h3>
                    <p className="text-gray-600 mb-4">
                      Join discussions about product development, share tips, and ask questions
                    </p>
                    <button className="btn">Join Forum</button>
                  </div>
                </div>
                
                <div className="card">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                      <Users className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Success Stories</h3>
                    <p className="text-gray-600 mb-4">
                      Read about farmers who have successfully created and marketed their products
                    </p>
                    <button className="btn">Read Stories</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Call to Action */}
      <section className="section bg-green-600 text-white">
        <div className="container text-center">
          <h2 className="section-title text-white">Ready to Create Your First Product?</h2>
          <p className="section-subtitle text-green-100">
            Start with our beginner-friendly guides and join thousands of farmers creating innovative solutions
          </p>
          <div className="space-x-4">
            <button className="btn bg-white text-green-600 hover:bg-gray-100">Start Creating</button>
            <button className="btn btn-secondary border-white text-white hover:bg-white hover:text-green-600">
              Get Expert Help
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductGuide;
