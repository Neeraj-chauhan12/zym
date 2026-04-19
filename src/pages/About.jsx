import React from 'react';

const About = () => {
  const stats = [
    { number: '500+', label: 'Members' },
    { number: '20+', label: 'Trainers' },
    { number: '10+', label: 'Years Experience' },
    { number: '50+', label: 'Equipment' },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&h=600&fit=crop" 
            alt="About Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900 to-pink-900/80"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">About <span className="text-pink-400">ZYM</span></h1>
          <p className="text-xl text-white/80">Your journey to fitness starts here</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Our <span className="text-pink-500">Story</span></h2>
              <p className="text-gray-300 text-lg mb-4">
                Founded in 2015, ZYM Fitness has been dedicated to helping people achieve their fitness goals. 
                We believe that everyone deserves access to quality fitness facilities and expert guidance.
              </p>
              <p className="text-gray-300 text-lg">
                Our state-of-the-art gym features the latest equipment, certified trainers, and a supportive 
                community that will keep you motivated on your fitness journey.
              </p>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop" 
              alt="Gym" 
              className="rounded-2xl w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-pink-500 mb-2">{stat.number}</div>
                <div className="text-white text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-white mb-12">Our <span className="text-pink-500">Values</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800 p-8 rounded-2xl border border-pink-500/20 hover:border-pink-500/50 transition-all">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-white mb-2">Excellence</h3>
              <p className="text-gray-400">We strive for excellence in everything we do</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-white mb-2">Community</h3>
              <p className="text-gray-400">Building a supportive fitness community</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl border border-red-500/20 hover:border-red-500/50 transition-all">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="text-xl font-bold text-white mb-2">Integrity</h3>
              <p className="text-gray-400">Honest and transparent in our approach</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;