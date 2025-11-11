import React from 'react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Dr. Sarah Chen',
      role: 'AI Researcher',
      content: 'UFX World has been instrumental in connecting me with brilliant minds across the globe. The resources and community support are unparalleled.',
      avatar: '👩‍🔬',
    },
    {
      name: 'Alex Martinez',
      role: 'Full Stack Developer',
      content: 'The Open APIs provided by UFX World have accelerated our product development significantly. Highly recommended for any AI startup.',
      avatar: '👨‍💻',
    },
    {
      name: 'Priya Patel',
      role: 'ML Engineer',
      content: 'The learning resources and mentorship opportunities available through UFX World are outstanding. A true game-changer for AI professionals.',
      avatar: '👩‍💼',
    },
  ];

  return (
    <section className="relative py-20 md:py-32 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="section-title">What Our Community Says</h2>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="card-base"
              style={{
                animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              {/* Stars */}
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 pt-16 border-t border-gray-200 dark:border-gray-700">
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8 text-lg">
            Trusted by leading organizations
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {['Google', 'OpenAI', 'Meta', 'DeepMind'].map((org, index) => (
              <div
                key={index}
                className="p-4 rounded-lg bg-gray-100 dark:bg-gray-800"
                style={{
                  animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <p className="font-semibold text-gray-700 dark:text-gray-300">{org}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
