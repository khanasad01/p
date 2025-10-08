import React from 'react';
import { Shield, Globe, Brain, FileText, Mic, Users } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Shield,
      title: 'Real-Time Multimodal Detection',
      description: 'Verify text, images, videos, deepfakes, audio, and URLs instantly with AI-powered analysis.',
      image: 'https://d64gsuwffb70l.cloudfront.net/68d1195ba9eaf6ec95a33938_1758534017974_f2a99b18.webp'
    },
    {
      icon: Brain,
      title: 'Explainable AI Insights',
      description: 'Get transparent breakdowns of what\'s real vs. fake with detailed explanations.',
      image: 'https://d64gsuwffb70l.cloudfront.net/68d1195ba9eaf6ec95a33938_1758534020224_955410c7.webp'
    },
    {
      icon: FileText,
      title: 'Complaint Filing System',
      description: 'Report misinformation directly with live tracking and action updates.',
      image: 'https://d64gsuwffb70l.cloudfront.net/68d1195ba9eaf6ec95a33938_1758534022439_575a7af1.webp'
    },
    {
      icon: Mic,
      title: 'Voice-to-Text Input',
      description: 'Speak instead of typing - inclusive for all literacy levels and languages.',
      image: 'https://d64gsuwffb70l.cloudfront.net/68d1195ba9eaf6ec95a33938_1758534025152_9b88cef7.webp'
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Available in 20+ languages including Hindi, English, Tamil, Spanish, Arabic.',
      image: 'https://d64gsuwffb70l.cloudfront.net/68d1195ba9eaf6ec95a33938_1758534024427_05a04ec7.webp'
    },
    {
      icon: Users,
      title: 'Trust Graph Network',
      description: 'Every verification strengthens the global truth infrastructure.',
      image: 'https://d64gsuwffb70l.cloudfront.net/68d1195ba9eaf6ec95a33938_1758534030025_82e1ff63.webp'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Universal Truth Engine
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            The world's first comprehensive misinformation detection platform. 
            Verify any content, in any language, in real-time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="group bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center mr-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="w-16 h-16 rounded-xl overflow-hidden">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-slate-900 to-blue-900 rounded-3xl p-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">$78B+</div>
              <div className="text-blue-200">Annual misinformation damage</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">6x</div>
              <div className="text-blue-200">Fake news spreads faster</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">20+</div>
              <div className="text-blue-200">Languages supported</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">Real-time</div>
              <div className="text-blue-200">Instant verification</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;