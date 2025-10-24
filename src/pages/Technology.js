import React from 'react';
import { 
  Smartphone, 
  Satellite, 
  Cpu, 
  Droplets, 
  Zap, 
  Leaf,
  TrendingUp,
  Shield,
  Clock,
  DollarSign
} from 'lucide-react';

const Technology = () => {
  const technologies = [
    {
      title: "Precision Agriculture",
      icon: <Satellite />,
      description: "GPS-guided farming systems that optimize field operations and resource usage",
      benefits: [
        "Reduces fertilizer and pesticide waste by 20-40%",
        "Improves crop yields by 15-25%",
        "Enables data-driven decision making",
        "Reduces environmental impact"
      ],
      implementation: "Start with soil mapping and yield monitoring, then gradually integrate GPS guidance systems.",
      cost: "Medium to High",
      timeline: "6-12 months"
    },
    {
      title: "IoT Sensors & Monitoring",
      icon: <Cpu />,
      description: "Smart sensors that monitor soil moisture, temperature, and crop health in real-time",
      benefits: [
        "Real-time monitoring of crop conditions",
        "Automated irrigation control",
        "Early detection of diseases and pests",
        "Water savings of 30-50%"
      ],
      implementation: "Begin with basic soil moisture sensors, then expand to comprehensive monitoring systems.",
      cost: "Low to Medium",
      timeline: "3-6 months"
    },
    {
      title: "Drone Technology",
      icon: <Zap />,
      description: "Aerial imaging and spraying systems for crop monitoring and precision application",
      benefits: [
        "High-resolution crop health mapping",
        "Precision spraying reduces chemical usage",
        "Quick field assessment and monitoring",
        "Access to difficult terrain areas"
      ],
      implementation: "Start with basic imaging drones, then progress to spraying capabilities.",
      cost: "Medium",
      timeline: "4-8 months"
    },
    {
      title: "Smart Irrigation Systems",
      icon: <Droplets />,
      description: "Automated irrigation systems that optimize water usage based on real-time data",
      benefits: [
        "Water savings of 25-40%",
        "Improved crop health and yield",
        "Reduced labor costs",
        "Weather-responsive scheduling"
      ],
      implementation: "Install soil moisture sensors first, then integrate with automated valve control systems.",
      cost: "Medium",
      timeline: "2-6 months"
    },
    {
      title: "Mobile Farm Management Apps",
      icon: <Smartphone />,
      description: "Digital tools for farm planning, record keeping, and decision support",
      benefits: [
        "Centralized farm data management",
        "Improved planning and forecasting",
        "Better compliance and record keeping",
        "Access to market information"
      ],
      implementation: "Choose user-friendly apps and start with basic record keeping features.",
      cost: "Low",
      timeline: "1-2 months"
    },
    {
      title: "Vertical Farming Systems",
      icon: <Leaf />,
      description: "Indoor farming systems that maximize space utilization and enable year-round production",
      benefits: [
        "Year-round crop production",
        "Reduced land requirements",
        "Controlled growing environment",
        "Higher yields per square foot"
      ],
      implementation: "Start with small-scale systems for high-value crops, then expand based on success.",
      cost: "High",
      timeline: "12-18 months"
    }
  ];

  const techTrends = [
    {
      trend: "Artificial Intelligence in Agriculture",
      description: "AI-powered crop disease detection, yield prediction, and automated decision-making systems",
      impact: "High",
      timeline: "2-3 years"
    },
    {
      trend: "Blockchain for Supply Chain",
      description: "Transparent tracking of agricultural products from farm to consumer",
      impact: "Medium",
      timeline: "3-5 years"
    },
    {
      trend: "Robotics and Automation",
      description: "Automated harvesting, weeding, and crop maintenance systems",
      impact: "High",
      timeline: "5-7 years"
    },
    {
      trend: "Gene Editing Technologies",
      description: "CRISPR and other gene editing tools for crop improvement",
      impact: "Medium",
      timeline: "7-10 years"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Latest Agricultural Technology</h1>
          <p>Discover cutting-edge technologies that are revolutionizing farming practices and improving productivity</p>
        </div>
      </section>

      {/* Technology Overview */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Technology Solutions for Modern Farming</h2>
          <p className="section-subtitle">
            Explore the latest agricultural technologies that can transform your farming operations
          </p>
          
          <div className="grid grid-2">
            {technologies.map((tech, index) => (
              <div key={index} className="innovation-showcase">
                <div className="innovation-content">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4 text-green-600">
                      {tech.icon}
                    </div>
                    <h3 className="innovation-title">{tech.title}</h3>
                  </div>
                  
                  <p className="innovation-description">{tech.description}</p>
                  
                  <h4 className="font-semibold text-gray-800 mb-2">Key Benefits:</h4>
                  <ul className="innovation-benefits">
                    {tech.benefits.map((benefit, idx) => (
                      <li key={idx}>{benefit}</li>
                    ))}
                  </ul>
                  
                  <div className="grid grid-3 gap-4 mt-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Implementation</div>
                      <div className="text-sm font-medium">{tech.implementation}</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Cost</div>
                      <div className="text-sm font-medium">{tech.cost}</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Timeline</div>
                      <div className="text-sm font-medium">{tech.timeline}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Trends */}
      <section className="section bg-gray-50">
        <div className="container">
          <h2 className="section-title">Future Technology Trends</h2>
          <p className="section-subtitle">
            Stay ahead of the curve with emerging technologies that will shape the future of agriculture
          </p>
          
          <div className="grid grid-2">
            {techTrends.map((trend, index) => (
              <div key={index} className="card">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-800">{trend.trend}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    trend.impact === 'High' ? 'bg-red-100 text-red-800' :
                    trend.impact === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {trend.impact} Impact
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{trend.description}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-1" />
                  Expected: {trend.timeline}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Adoption Guide */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Getting Started with Agricultural Technology</h2>
          <p className="section-subtitle">
            Follow these steps to successfully integrate technology into your farming operations
          </p>
          
          <div className="grid grid-3">
            <div className="step-card card">
              <div className="step-number">1</div>
              <h3 className="text-xl font-semibold mb-3">Assess Your Needs</h3>
              <p className="text-gray-600">Identify specific challenges and opportunities in your farming operation</p>
            </div>
            <div className="step-card card">
              <div className="step-number">2</div>
              <h3 className="text-xl font-semibold mb-3">Start Small</h3>
              <p className="text-gray-600">Begin with one technology and master it before expanding</p>
            </div>
            <div className="step-card card">
              <div className="step-number">3</div>
              <h3 className="text-xl font-semibold mb-3">Measure Results</h3>
              <p className="text-gray-600">Track performance improvements and ROI to justify further investments</p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold text-green-800 mb-2">Ready to Get Started?</h3>
              <p className="text-green-700 mb-4">
                Our team can help you identify the right technologies for your specific farming needs and guide you through implementation.
              </p>
              <button className="btn">Contact Our Experts</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Technology;
