import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Lightbulb, 
  BookOpen, 
  Users, 
  ArrowRight,
  Calendar,
  Globe
} from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <TrendingUp />,
      title: "Latest Technology",
      description: "Stay updated with cutting-edge agricultural technologies and innovations"
    },
    {
      icon: <Lightbulb />,
      title: "Innovation Hub",
      description: "Discover revolutionary farming methods and sustainable solutions"
    },
    {
      icon: <BookOpen />,
      title: "Product Guides",
      description: "Learn how to create and implement new agricultural products"
    },
    {
      icon: <Users />,
      title: "Farmer Community",
      description: "Connect with fellow farmers and share best practices"
    }
  ];

  const latestNews = [
    {
      date: "December 15, 2024",
      title: "AI-Powered Crop Monitoring Systems",
      excerpt: "New artificial intelligence systems are revolutionizing how farmers monitor crop health and predict yields with unprecedented accuracy."
    },
    {
      date: "December 12, 2024",
      title: "Vertical Farming Breakthroughs",
      excerpt: "Innovative vertical farming techniques are enabling year-round crop production in urban areas with minimal water usage."
    },
    {
      date: "December 10, 2024",
      title: "Sustainable Irrigation Solutions",
      excerpt: "Smart irrigation systems using IoT sensors are helping farmers reduce water consumption while improving crop yields."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Agricultural Innovation Hub</h1>
          <p>Discover the latest technology and innovations that are transforming farming practices worldwide</p>
          <div className="space-x-4">
            <Link to="/register" className="btn">Join AgriHub</Link>
            <Link to="/technology" className="btn btn-secondary">Explore Technology</Link>
            <Link to="/innovations" className="btn btn-secondary">View Innovations</Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Why Choose AgriHub?</h2>
          <p className="section-subtitle">
            We provide comprehensive resources to help farmers stay ahead with the latest agricultural innovations
          </p>
          <div className="grid grid-4">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card">
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <h2 className="section-title">Latest Agricultural News</h2>
          <p className="section-subtitle">
            Stay informed about the newest developments in agricultural technology and innovation
          </p>
          <div className="grid grid-3">
            {latestNews.map((news, index) => (
              <div key={index} className="news-card card">
                <div className="news-date">
                  <Calendar className="inline w-4 h-4 mr-2" />
                  {news.date}
                </div>
                <h3 className="news-title">{news.title}</h3>
                <p className="news-excerpt">{news.excerpt}</p>
                <Link to="/technology" className="text-green-600 hover:text-green-700 font-medium inline-flex items-center mt-3">
                  Read More <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

                {/* Call to Action */}
          <section className="section">
            <div className="container text-center">
              <h2 className="section-title">Ready to Transform Your Farming?</h2>
              <p className="section-subtitle">
                Join thousands of farmers who are already using cutting-edge technology to improve their yields and sustainability
              </p>
              <div className="space-x-4">
                <Link to="/register" className="btn">Join AgriHub</Link>
                <Link to="/product-guide" className="btn btn-secondary">Start Creating Products</Link>
                <Link to="/resources" className="btn btn-secondary">Browse Resources</Link>
              </div>
            </div>
          </section>

      {/* Stats Section */}
      <section className="section bg-green-600 text-white">
        <div className="container">
          <div className="grid grid-4 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-green-100">Farmers Worldwide</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-green-100">Innovations</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-green-100">Countries</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-green-100">Success Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
