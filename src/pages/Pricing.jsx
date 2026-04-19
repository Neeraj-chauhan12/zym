import React from 'react';

const Pricing = () => {
  const plans = [
    {
      name: 'Basic',
      price: '₹1,999',
      period: '/month',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=200&fit=crop',
      features: [
        'Gym Access',
        'Basic Equipment',
        'Locker Room',
        '1 Free Training Session'
      ],
      popular: false
    },
    {
      name: 'Premium',
      price: '₹3,499',
      period: '/month',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=200&fit=crop',
      features: [
        'Full Gym Access',
        'All Equipment',
        'Group Classes',
        'Personal Trainer (4 sessions)',
        'Sauna Access',
        'Free Parking'
      ],
      popular: true
    },
    {
      name: 'Elite',
      price: '₹5,999',
      period: '/month',
      image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=200&fit=crop',
      features: [
        '24/7 Gym Access',
        'Unlimited Personal Training',
        'All Group Classes',
        'Nutrition Plan',
        'Recovery Sessions',
        'VIP Lounge Access',
        'Family Membership (1)'
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=600&fit=crop" 
            alt="Pricing Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-900 to-orange-900/80"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Membership <span className="text-pink-400">Plans</span></h1>
          <p className="text-xl text-white/80">Choose the plan that fits your fitness goals</p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div 
                key={index}
                className={`relative bg-gray-800 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 ${plan.popular ? 'ring-4 ring-pink-500' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-pink-500 text-white text-center py-2 font-bold">
                    Most Popular
                  </div>
                )}
                <div className="h-32 relative">
                  <img src={plan.image} alt={plan.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                  </div>
                </div>
                <div className="p-8">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-400">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-300">
                        <span className="text-pink-500 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 rounded-full font-bold transition-all hover:transform hover:scale-105 ${
                    plan.popular 
                      ? 'bg-pink-500 hover:bg-pink-600 text-white' 
                      : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}>
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Link */}
      <section className="py-20 px-4 bg-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Have Questions?</h2>
          <p className="text-gray-400 mb-8">Check our FAQ for answers to common questions</p>
          <a href="/faq" className="inline-block px-8 py-4 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-full transition-all hover:transform hover:scale-105">
            View FAQ
          </a>
        </div>
      </section>
    </div>
  );
};

export default Pricing;