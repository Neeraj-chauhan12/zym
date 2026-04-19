import React from 'react';

const Services = () => {
  const services = [
    {
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=250&fit=crop',
      title: 'Weight Training',
      desc: 'Full gym access with free weights and machines',
      price: '₹2000/month',
    },
    {
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop',
      title: 'Yoga Classes',
      desc: 'Morning and evening yoga sessions',
      price: '₹1500/month',
    },
    {
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=250&fit=crop',
      title: 'Personal Training',
      desc: 'One-on-one sessions with certified trainers',
      price: '₹5000/month',
    },
    {
      image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400&h=250&fit=crop',
      title: 'Cardio Zone',
      desc: 'Treadmills, bikes, and cardio equipment',
      price: '₹1800/month',
    },
    {
      image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=250&fit=crop',
      title: 'Boxing',
      desc: 'Boxing training with professional coaches',
      price: '₹3000/month',
    },
    {
      image: 'https://images.unsplash.com/photo-1519315901367-f34f9150fa56?w=400&h=250&fit=crop',
      title: 'Swimming',
      desc: 'Indoor pool with coaching available',
      price: '₹2500/month',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1920&h=600&fit=crop" 
            alt="Services Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-pink-900 to-purple-900/80"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Our <span className="text-pink-400">Services</span></h1>
          <p className="text-xl text-white/80">Everything you need to achieve your fitness goals</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-gray-800 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 group"
              >
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="h-40 w-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-pink-500 font-bold text-lg">{service.price}</span>
                    <button className="px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-full transition-all">
                      Join Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-white mb-12">Additional <span className="text-pink-500">Benefits</span></h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Locker Rooms', 'Showers', 'Free Parking', '24/7 Access'].map((item, index) => (
              <div key={index} className="bg-gray-700 p-6 rounded-xl text-center hover:bg-gray-600 transition-all">
                <div className="text-3xl mb-2">✓</div>
                <div className="text-white font-semibold">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;