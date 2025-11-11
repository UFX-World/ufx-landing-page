import React from 'react';
import { Cpu, Globe, BookMarked, Zap } from 'lucide-react';

export default function Products() {
  const products = [
    {
      icon: Cpu,
      title: 'AI Labs',
      description: 'Advanced research and development environment for AI scientists and engineers to collaborate on groundbreaking projects.',
    },
    {
      icon: Globe,
      title: 'Global AI Community',
      description: 'Connect with millions of AI professionals, share knowledge, and build lasting relationships across the globe.',
    },
    {
      icon: BookMarked,
      title: 'Learning Resources',
      description: 'Comprehensive courses, tutorials, and documentation to master AI development and stay updated with latest trends.',
    },
    {
      icon: Zap,
      title: 'Open APIs',
      description: 'Powerful, scalable APIs to integrate AI capabilities into your applications with ease and efficiency.',
    },
  ];

  return (
    <section id="products" className="relative py-20 md:py-32 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="section-title">What We Build</h2>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div
                key={index}
                className="card-base border-l-4 border-gradient-to-r from-blue-600 to-purple-600"
                style={{
                  animation: `slideUp 0.6s ease-out ${index * 0.15}s both`,
                }}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {product.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
