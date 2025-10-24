import React from 'react';
import { 
  Lightbulb, 
  Globe, 
  TrendingUp, 
  Users, 
  Award,
  Star,
  MapPin,
  Calendar,
  DollarSign,
  Leaf
} from 'lucide-react';

const Innovations = () => {
  const innovations = [
    {
      title: "Hydroponic Vertical Farms",
      location: "Netherlands",
      description: "Revolutionary soil-less farming systems that produce 10x more food per square meter while using 90% less water",
      impact: "High",
      category: "Sustainable Farming",
      benefits: [
        "Year-round production regardless of weather",
        "Minimal water and land usage",
        "No pesticides or herbicides needed",
        "Consistent crop quality and yield"
      ],
      successMetrics: {
        yield: "10x increase",
        water: "90% reduction",
        space: "95% less land required",
        profit: "300% ROI in 2 years"
      },
      implementation: "Start with small-scale systems for herbs and leafy greens, then expand to larger operations",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400"
    },
    {
      title: "AI-Powered Crop Disease Detection",
      location: "United States",
      description: "Machine learning algorithms that identify plant diseases from smartphone photos with 95% accuracy",
      impact: "High",
      category: "Digital Agriculture",
      benefits: [
        "Early disease detection prevents crop loss",
        "Reduces need for chemical treatments",
        "Real-time monitoring capabilities",
        "Accessible to all farmers via mobile app"
      ],
      successMetrics: {
        accuracy: "95% detection rate",
        cost: "80% reduction in treatment costs",
        time: "Instant diagnosis",
        coverage: "Works with 50+ crop types"
      },
      implementation: "Download the app, take photos of suspicious plants, and receive instant diagnosis and treatment recommendations",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400"
    },
    {
      title: "Solar-Powered Irrigation Systems",
      location: "India",
      description: "Off-grid irrigation solutions that use solar energy to pump water, making farming sustainable in remote areas",
      impact: "Medium",
      category: "Renewable Energy",
      benefits: [
        "Zero electricity costs",
        "Works in remote locations",
        "Environmentally friendly",
        "Low maintenance requirements"
      ],
      successMetrics: {
        cost: "100% reduction in electricity bills",
        coverage: "Works in 100% of locations",
        maintenance: "Minimal upkeep required",
        lifespan: "25+ years operation"
      },
      implementation: "Install solar panels, connect to water pump, and enjoy free irrigation powered by sunlight",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
    },
    {
      title: "Biochar Soil Amendment",
      location: "Brazil",
      description: "Carbon-rich charcoal that improves soil fertility, water retention, and carbon sequestration",
      impact: "Medium",
      category: "Soil Health",
      benefits: [
        "Improves soil structure and fertility",
        "Increases water retention by 20-30%",
        "Reduces fertilizer requirements",
        "Carbon negative farming practice"
      ],
      successMetrics: {
        fertility: "25% increase in crop yields",
        water: "30% better retention",
        carbon: "2-3 tons CO2 sequestered per hectare",
        cost: "50% reduction in fertilizer needs"
      },
      implementation: "Apply biochar to soil at 5-10% by volume, mix thoroughly, and plant crops as usual",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400"
    },
    {
      title: "Drone Swarm Pollination",
      location: "Japan",
      description: "Autonomous drone fleets that pollinate crops, solving the global bee population decline crisis",
      impact: "High",
      category: "Automation",
      benefits: [
        "Consistent pollination regardless of bee populations",
        "Precise application to specific areas",
        "24/7 operation capability",
        "Data collection during pollination"
      ],
      successMetrics: {
        efficiency: "99% pollination success rate",
        speed: "10x faster than natural pollination",
        coverage: "100% of target areas",
        cost: "40% less than manual pollination"
      },
      implementation: "Program flight paths, set pollination parameters, and deploy drone swarms during flowering season",
      image: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=400"
    },
    {
      title: "Smart Greenhouse Automation",
      location: "Israel",
      description: "Fully automated greenhouses that control temperature, humidity, and nutrients for optimal crop growth",
      impact: "Medium",
      category: "Controlled Environment",
      benefits: [
        "Optimal growing conditions year-round",
        "Reduced labor requirements",
        "Higher quality and consistent yields",
        "Energy efficient operations"
      ],
      successMetrics: {
        yield: "3x increase in production",
        quality: "95% premium grade produce",
        labor: "70% reduction in manual work",
        energy: "40% more efficient than traditional"
      },
      implementation: "Install sensors and automation systems, program optimal parameters, and monitor remotely",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400"
    }
  ];

  const innovationCategories = [
    { name: "Sustainable Farming", count: 15, icon: <Leaf /> },
    { name: "Digital Agriculture", count: 23, icon: <TrendingUp /> },
    { name: "Renewable Energy", count: 8, icon: <Globe /> },
    { name: "Soil Health", count: 12, icon: <Award /> },
    { name: "Automation", count: 19, icon: <Users /> },
    { name: "Controlled Environment", count: 11, icon: <Lightbulb /> }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Revolutionary Agricultural Innovations</h1>
          <p>Discover groundbreaking innovations that are transforming farming practices and creating sustainable solutions</p>
        </div>
      </section>

      {/* Innovation Categories */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Innovation Categories</h2>
          <p className="section-subtitle">
            Explore innovations across different areas of agricultural advancement
          </p>
          
          <div className="grid grid-3">
            {innovationCategories.map((category, index) => (
              <div key={index} className="resource-category">
                <div className="resource-icon">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                <p className="text-gray-600 mb-3">{category.count} innovations</p>
                <button className="btn btn-secondary">Explore</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Innovations */}
      <section className="section bg-gray-50">
        <div className="container">
          <h2 className="section-title">Featured Innovations</h2>
          <p className="section-subtitle">
            Revolutionary agricultural solutions that are making a real impact worldwide
          </p>
          
          <div className="grid grid-2">
            {innovations.map((innovation, index) => (
              <div key={index} className="innovation-showcase">
                <img 
                  src={innovation.image} 
                  alt={innovation.title}
                  className="innovation-image"
                />
                <div className="innovation-content">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="innovation-title">{innovation.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      innovation.impact === 'High' ? 'bg-red-100 text-red-800' :
                      innovation.impact === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {innovation.impact} Impact
                    </span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    {innovation.location}
                    <span className="mx-2">•</span>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {innovation.category}
                    </span>
                  </div>
                  
                  <p className="innovation-description">{innovation.description}</p>
                  
                  <h4 className="font-semibold text-gray-800 mb-2">Key Benefits:</h4>
                  <ul className="innovation-benefits">
                    {innovation.benefits.map((benefit, idx) => (
                      <li key={idx}>{benefit}</li>
                    ))}
                  </ul>
                  
                  <h4 className="font-semibold text-gray-800 mb-2">Success Metrics:</h4>
                  <div className="grid grid-2 gap-3 mb-4">
                    {Object.entries(innovation.successMetrics).map(([key, value]) => (
                      <div key={key} className="text-center p-2 bg-gray-50 rounded">
                        <div className="text-xs text-gray-600 capitalize">{key}</div>
                        <div className="text-sm font-medium">{value}</div>
                      </div>
                    ))}
                  </div>
                  
                  <h4 className="font-semibold text-gray-800 mb-2">Implementation:</h4>
                  <p className="text-sm text-gray-600 mb-3">{innovation.implementation}</p>
                  
                  <button className="btn w-full">Learn More</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Success Stories */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Success Stories</h2>
          <p className="section-subtitle">
            Real farmers sharing their experiences with agricultural innovations
          </p>
          
          <div className="grid grid-2">
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Maria Rodriguez</h3>
                  <p className="text-sm text-gray-600">Organic Farmer, Spain</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "Implementing hydroponic vertical farming increased our lettuce production by 8x while using 90% less water. 
                The investment paid for itself in just 18 months."
              </p>
              <div className="flex items-center text-sm text-gray-500">
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <Star className="w-4 h-4 text-yellow-400 mr-2" />
                5.0 rating
              </div>
            </div>
            
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold">John Smith</h3>
                  <p className="text-sm text-gray-600">Corn Farmer, USA</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "AI disease detection saved our entire crop last year. We caught a fungal infection early and 
                treated only the affected areas, saving thousands in potential losses."
              </p>
              <div className="flex items-center text-sm text-gray-500">
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <Star className="w-4 h-4 text-yellow-400 mr-2" />
                5.0 rating
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section bg-green-600 text-white">
        <div className="container text-center">
          <h2 className="section-title text-white">Ready to Innovate?</h2>
          <p className="section-subtitle text-green-100">
            Join the agricultural revolution and discover how these innovations can transform your farming operation
          </p>
          <div className="space-x-4">
            <button className="btn bg-white text-green-600 hover:bg-gray-100">Start Your Innovation Journey</button>
            <button className="btn btn-secondary border-white text-white hover:bg-white hover:text-green-600">
              Contact Innovation Experts
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Innovations;
