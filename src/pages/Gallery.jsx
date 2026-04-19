import React from 'react';

const Gallery = () => {
  const images = [
    { image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop', title: 'Weight Area' },
    { image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop', title: 'Yoga Studio' },
    { image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400&h=300&fit=crop', title: 'Cardio Zone' },
    { image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=300&fit=crop', title: 'Boxing Ring' },
    { image: 'https://images.unsplash.com/photo-1519315901367-f34f9150fa56?w=400&h=300&fit=crop', title: 'Swimming Pool' },
    { image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=300&fit=crop', title: 'Training Area' },
    { image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop', title: 'Group Classes' },
    { image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop', title: 'Cycling Studio' },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&h=600&fit=crop" 
            alt="Gallery Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 to-purple-900/80"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Our <span className="text-pink-400">Gallery</span></h1>
          <p className="text-xl text-white/80">Take a tour of our world-class facility</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map((img, index) => (
              <div 
                key={index}
                className="relative group overflow-hidden rounded-2xl cursor-pointer"
              >
                <img 
                  src={img.image} 
                  alt={img.title} 
                  className="h-64 w-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <span className="text-white text-xl font-bold">{img.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-pink-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Want a Personal Tour?</h2>
          <p className="text-xl text-white/90 mb-8">Visit us today and see our facility firsthand!</p>
          <a href="/contact" className="inline-block px-8 py-4 bg-white text-pink-600 font-bold rounded-full text-lg hover:bg-gray-100 transition-all transform hover:scale-105">
            Schedule a Visit
          </a>
        </div>
      </section>
    </div>
  );
};

export default Gallery;