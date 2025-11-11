import React from 'react';
import { Zap, Users, BookOpen, Lightbulb } from 'lucide-react';

export default function Mission() {
  const features = [
    {
      icon: Zap,
      title: 'AI Tools',
      description: 'Cutting-edge tools and APIs for AI development',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Connect with developers and researchers worldwide',
    },
    {
      icon: BookOpen,
      title: 'Education',
      description: 'Learning resources and training materials',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Pushing the boundaries of AI technology',
    },
  ];

  return (
    <section id="mission" className="relative py-20 md:py-32 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="section-title">Our Mission</h2>

        {/* Description */}
        <p className="text-center text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto mb-16 leading-relaxed">
          UFX World empowers developers, researchers, and innovators worldwide to create, collaborate, and grow in AI. We focus on building tools, educational resources, and a global community.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="card-base text-center group"
                style={{
                  animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
