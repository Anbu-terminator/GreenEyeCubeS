import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { 
  BarChart3, 
  Satellite, 
  CloudRain, 
  Bug, 
  Microscope, 
  Sprout,
  Box,
  ChevronRight,
  Leaf,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationCard {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  gradient: string;
  path: string;
  features: string[];
}

export default function Home() {
  const [, setLocation] = useLocation();

  const navigationCards: NavigationCard[] = [
    {
      title: "Live Sensor Data",
      description: "Monitor real-time field conditions with ThingSpeak integration",
      icon: BarChart3,
      color: "text-blue-600",
      gradient: "from-blue-500 to-blue-600",
      path: "/dashboard#sensors",
      features: ["Soil Moisture", "VOC Levels", "Light Values", "Angle Monitoring"]
    },
    {
      title: "NDVI Analysis",
      description: "Satellite-based vegetation health monitoring and analysis",
      icon: Satellite,
      color: "text-green-600",
      gradient: "from-green-500 to-green-600",
      path: "/dashboard#ndvi",
      features: ["Vegetation Health", "Growth Patterns", "Risk Assessment", "Heatmap Visualization"]
    },
    {
      title: "Weather Forecast",
      description: "Advanced weather monitoring with rain alert system",
      icon: CloudRain,
      color: "text-blue-500",
      gradient: "from-blue-400 to-blue-500",
      path: "/dashboard#weather",
      features: ["24h Forecast", "Rain Alerts", "Humidity Tracking", "Wind Speed"]
    },
    {
      title: "Pest Risk Assessment",
      description: "AI-powered pest infestation prediction and prevention",
      icon: Bug,
      color: "text-orange-600",
      gradient: "from-orange-500 to-orange-600",
      path: "/dashboard#pest",
      features: ["Risk Levels", "Environmental Factors", "Prevention Tips", "Real-time Updates"]
    },
    {
      title: "Disease Detection",
      description: "Plant disease identification using advanced image analysis",
      icon: Microscope,
      color: "text-red-600",
      gradient: "from-red-500 to-red-600",
      path: "/dashboard#disease",
      features: ["Image Analysis", "Disease Identification", "Treatment Recommendations", "Confidence Scoring"]
    },
    {
      title: "Crop Recommendations",
      description: "Smart crop selection based on environmental conditions",
      icon: Sprout,
      color: "text-green-500",
      gradient: "from-green-400 to-green-500",
      path: "/dashboard#crops",
      features: ["Climate Matching", "Soil Analysis", "Yield Predictions", "Best Practices"]
    }
  ];

  const handleCardClick = (path: string) => {
    if (path.includes('#')) {
      const [route, section] = path.split('#');
      setLocation(route);
      // Scroll to section after navigation
      setTimeout(() => {
        const element = document.getElementById(section);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      setLocation(path);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const cardHoverVariants = {
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-agri-green/10 to-blue-500/10"></div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center justify-center mb-6"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-agri-green to-agri-dark-green rounded-2xl flex items-center justify-center mr-4">
                <Box className="text-white text-2xl" />
              </div>
              <div>
                <h1 className="text-5xl font-bold text-gray-900 mb-2">
                  Green Eye <span className="text-agri-green">Cube</span>
                </h1>
                <p className="text-xl text-gray-600">Smart Agriculture Dashboard</p>
              </div>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg text-gray-700 max-w-3xl mx-auto mb-8"
            >
              Revolutionize your farming with AI-powered insights, real-time monitoring, 
              and predictive analytics. Make data-driven decisions for sustainable agriculture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex items-center justify-center space-x-6 text-sm text-gray-600"
            >
              <div className="flex items-center">
                <Leaf className="w-4 h-4 text-agri-green mr-2" />
                <span>Real-time Monitoring</span>
              </div>
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 text-agri-green mr-2" />
                <span>AI Predictions</span>
              </div>
              <div className="flex items-center">
                <Satellite className="w-4 h-4 text-agri-green mr-2" />
                <span>Satellite Analysis</span>
              </div>
            </motion.div>
          </div>

          {/* Navigation Cards Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {navigationCards.map((card, index) => (
              <motion.div
                key={card.title}
                variants={itemVariants}
                whileHover="hover"
                className="group cursor-pointer"
                onClick={() => handleCardClick(card.path)}
                data-testid={`nav-card-${index}`}
              >
                <motion.div
                  variants={cardHoverVariants}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  {/* Card Header */}
                  <div className={`bg-gradient-to-r ${card.gradient} p-6 text-white relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 transform translate-x-6 -translate-y-6 opacity-20">
                      <card.icon className="w-24 h-24" />
                    </div>
                    <div className="relative z-10">
                      <card.icon className="w-8 h-8 mb-3" />
                      <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                      <p className="text-white/90 text-sm">{card.description}</p>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <ul className="space-y-2 mb-6">
                      {card.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-agri-green rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Button
                      className="w-full bg-gray-900 hover:bg-gray-800 text-white group-hover:bg-agri-green group-hover:scale-105 transition-all duration-300"
                      data-testid={`button-explore-${index}`}
                    >
                      Explore Feature
                      <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-center mt-20"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Transform Your Farm?
              </h2>
              <p className="text-gray-600 mb-6">
                Access the complete dashboard with live data, analytics, and AI-powered insights
              </p>
              <Button
                onClick={() => setLocation('/dashboard')}
                className="bg-gradient-to-r from-agri-green to-agri-dark-green text-white px-8 py-3 text-lg hover:scale-105 transition-transform duration-300"
                data-testid="button-launch-dashboard"
              >
                Launch Dashboard
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}