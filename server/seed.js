const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { connectToDatabase } = require('./db/connection');

// Import models
const Technology = require('./models/Technology');
const TechTrend = require('./models/TechTrend');
const Innovation = require('./models/Innovation');
const InnovationCategory = require('./models/InnovationCategory');
const { ProductCategory, StepByStepGuide, ProductGuideResource } = require('./models/ProductGuide');
const { ResourceCategory, Resource, UpcomingEvent } = require('./models/Resource');

dotenv.config();

const seedData = async () => {
  try {
    await connectToDatabase();
    
    console.log('Starting database seeding...');

    // Clear existing data
    await Technology.deleteMany({});
    await TechTrend.deleteMany({});
    await Innovation.deleteMany({});
    await InnovationCategory.deleteMany({});
    await ProductCategory.deleteMany({});
    await StepByStepGuide.deleteMany({});
    await ProductGuideResource.deleteMany({});
    await ResourceCategory.deleteMany({});
    await Resource.deleteMany({});
    await UpcomingEvent.deleteMany({});

    console.log('Cleared existing data');

    // Seed Technologies
    const technologies = [
      {
        title: "Precision Agriculture",
        icon: "Satellite",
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
        icon: "Cpu",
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
        icon: "Zap",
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
        icon: "Droplets",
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
        icon: "Smartphone",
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
        icon: "Leaf",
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

    await Technology.insertMany(technologies);
    console.log('Seeded technologies');

    // Seed Tech Trends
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

    await TechTrend.insertMany(techTrends);
    console.log('Seeded tech trends');

    // Seed Innovation Categories
    const innovationCategories = [
      { name: "Sustainable Farming", count: 15, icon: "Leaf" },
      { name: "Digital Agriculture", count: 23, icon: "TrendingUp" },
      { name: "Renewable Energy", count: 8, icon: "Globe" },
      { name: "Soil Health", count: 12, icon: "Award" },
      { name: "Automation", count: 19, icon: "Users" },
      { name: "Controlled Environment", count: 11, icon: "Lightbulb" }
    ];

    await InnovationCategory.insertMany(innovationCategories);
    console.log('Seeded innovation categories');

    // Seed Innovations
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

    await Innovation.insertMany(innovations);
    console.log('Seeded innovations');

    // Seed Product Categories
    const productCategories = [
      {
        name: "Organic Fertilizers",
        difficulty: "Beginner",
        time: "2-4 weeks",
        cost: "$100-500",
        description: "Create natural fertilizers from farm waste and organic materials",
        icon: "TrendingUp"
      },
      {
        name: "Bio Pesticides",
        difficulty: "Intermediate",
        time: "4-6 weeks",
        cost: "$200-800",
        description: "Develop natural pest control solutions using plant extracts",
        icon: "Target"
      },
      {
        name: "Soil Amendments",
        difficulty: "Beginner",
        time: "1-3 weeks",
        cost: "$50-300",
        description: "Improve soil health with homemade organic amendments",
        icon: "CheckCircle"
      },
      {
        name: "Seed Treatments",
        difficulty: "Advanced",
        time: "6-8 weeks",
        cost: "$500-1500",
        description: "Create seed coatings that improve germination and early growth",
        icon: "Star"
      },
      {
        name: "Compost Teas",
        difficulty: "Beginner",
        time: "1-2 weeks",
        cost: "$50-200",
        description: "Brew liquid fertilizers from compost for foliar application",
        icon: "Lightbulb"
      },
      {
        name: "Microbial Inoculants",
        difficulty: "Advanced",
        time: "8-12 weeks",
        cost: "$800-2000",
        description: "Develop beneficial microorganism cultures for soil health",
        icon: "Users"
      }
    ];

    await ProductCategory.insertMany(productCategories);
    console.log('Seeded product categories');

    // Seed Step-by-Step Guides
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

    await StepByStepGuide.insertMany(stepByStepGuides);
    console.log('Seeded step-by-step guides');

    // Seed Product Guide Resources
    const productGuideResources = [
      {
        title: "Complete Product Development Guide",
        type: "PDF Guide",
        description: "Comprehensive 50-page guide covering all aspects of agricultural product development",
        icon: "FileText",
        download: "Download Guide"
      },
      {
        title: "Video Tutorial Series",
        type: "Video Course",
        description: "Step-by-step video tutorials for creating organic fertilizers and bio pesticides",
        icon: "Video",
        download: "Watch Videos"
      },
      {
        title: "Product Testing Protocols",
        type: "Testing Guide",
        description: "Standardized testing methods to ensure product quality and effectiveness",
        icon: "CheckCircle",
        download: "Get Protocols"
      },
      {
        title: "Market Analysis Report",
        type: "Research",
        description: "Market research on demand for organic agricultural products",
        icon: "TrendingUp",
        download: "Download Report"
      }
    ];

    await ProductGuideResource.insertMany(productGuideResources);
    console.log('Seeded product guide resources');

    // Seed Resource Categories
    const resourceCategories = [
      { id: 'all', name: 'All Resources', count: 156, icon: 'FileText' },
      { id: 'guides', name: 'Guides & Manuals', count: 45, icon: 'FileText' },
      { id: 'videos', name: 'Video Tutorials', count: 38, icon: 'Play' },
      { id: 'tools', name: 'Digital Tools', count: 23, icon: 'Globe' },
      { id: 'research', name: 'Research Papers', count: 32, icon: 'BookOpen' },
      { id: 'webinars', name: 'Webinars', count: 18, icon: 'Video' }
    ];

    await ResourceCategory.insertMany(resourceCategories);
    console.log('Seeded resource categories');

    // Seed Resources
    const resources = [
      {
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

    await Resource.insertMany(resources);
    console.log('Seeded resources');

    // Seed Upcoming Events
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

    await UpcomingEvent.insertMany(upcomingEvents);
    console.log('Seeded upcoming events');

    console.log('Database seeding completed successfully!');
    process.exit(0);

  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
