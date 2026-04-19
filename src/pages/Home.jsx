import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    { icon: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=100&h=100&fit=crop', title: 'Modern Equipment', desc: 'State-of-the-art fitness equipment' },
    { icon: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=100&h=100&fit=crop', title: 'Expert Trainers', desc: 'Certified professional trainers' },
    { icon: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=100&h=100&fit=crop', title: 'Personal Training', desc: 'Customized workout plans' },
    { icon: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&h=100&fit=crop', title: 'Yoga Classes', desc: 'Mind and body wellness' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop" 
            alt="Gym Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-red-900/80"></div>
        </div>
        
        {/* Animated shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-bounce">
            ZYM <span className="text-pink-400">FITNESS</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Transform Your Body, Elevate Your Life
          </p>
          <Link to="/contact" className="inline-block px-8 py-4 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-full text-lg transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-pink-500/50">
            Start Your Journey
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            Why Choose <span className="text-pink-500">ZYM</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 p-8 rounded-2xl text-center hover:bg-gray-700/50 transition-all duration-300 hover:transform hover:scale-105 border border-pink-500/20 hover:border-pink-500/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img src={feature.icon} alt={feature.title} className="w-16 h-16 mx-auto mb-4 rounded-full object-cover" />
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-pink-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform?</h2>
          <p className="text-xl text-white/90 mb-8">Join ZYM today and get 50% off your first month!</p>
          <Link to="/pricing" className="inline-block px-8 py-4 bg-white text-pink-600 font-bold rounded-full text-lg hover:bg-gray-100 transition-all transform hover:scale-105">
            View Membership Plans
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;