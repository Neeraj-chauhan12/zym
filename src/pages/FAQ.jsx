import React, { useState } from 'react';

const FAQ = () => {
  const faqs = [
    {
      question: 'What are your gym hours?',
      answer: 'Our gym is open 24/7 for all members. Group classes have specific timings which you can check on our app or at the front desk.'
    },
    {
      question: 'Do you offer a free trial?',
      answer: 'Yes! We offer a free 3-day trial for new members. Visit us today to get your free pass.'
    },
    {
      question: 'Can I cancel my membership anytime?',
      answer: 'Yes, you can cancel your membership at any time with a 30-day notice period. No cancellation fees apply.'
    },
    {
      question: 'Do you have personal trainers?',
      answer: 'Absolutely! We have certified personal trainers available for one-on-one sessions. You can book them with any membership plan.'
    },
    {
      question: 'What should I bring for my first workout?',
      answer: 'Just bring comfortable workout clothes, athletic shoes, and a water bottle. We provide towels and lockers.'
    },
    {
      question: 'Is there parking available?',
      answer: 'Yes, we have free parking available for all members. We also have covered parking for two-wheelers.'
    },
    {
      question: 'Do you offer nutrition guidance?',
      answer: 'Yes, our premium and elite plans include nutrition consultations. We also have nutritionists available for individual sessions.'
    },
    {
      question: 'Can I bring a friend?',
      answer: 'Elite members get one free guest pass per month. Other members can purchase guest passes at the front desk.'
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920&h=600&fit=crop" 
            alt="FAQ Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-900 to-blue-900/80"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Frequently Asked <span className="text-pink-400">Questions</span></h1>
          <p className="text-xl text-white/80">Find answers to common questions</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="mb-4 bg-gray-800 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-700/50 transition-all"
              >
                <span className="text-white font-semibold text-lg">{faq.question}</span>
                <span className={`text-pink-500 text-2xl transition-transform ${openIndex === index ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-400">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-pink-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Still Have Questions?</h2>
          <p className="text-white/90 mb-8">Contact us and we'll be happy to help!</p>
          <a href="/contact" className="inline-block px-8 py-4 bg-white text-pink-600 font-bold rounded-full text-lg hover:bg-gray-100 transition-all transform hover:scale-105">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default FAQ;