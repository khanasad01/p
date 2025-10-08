import React, { useState } from 'react';
import { BookOpen, Users, Award, TrendingUp } from 'lucide-react';

const Education: React.FC = () => {
  const [activeModule, setActiveModule] = useState(0);

  const modules = [
    {
      title: 'Recognizing Deepfakes',
      description: 'Learn to identify AI-generated videos and images',
      image: 'https://d64gsuwffb70l.cloudfront.net/68d1195ba9eaf6ec95a33938_1758534031749_7b08b4b5.webp',
      lessons: 12,
      duration: '45 min'
    },
    {
      title: 'Source Verification',
      description: 'Master the art of checking credible sources',
      image: 'https://d64gsuwffb70l.cloudfront.net/68d1195ba9eaf6ec95a33938_1758534033462_365df2f7.webp',
      lessons: 8,
      duration: '30 min'
    },
    {
      title: 'Emotional Manipulation',
      description: 'Understand how misinformation exploits emotions',
      image: 'https://d64gsuwffb70l.cloudfront.net/68d1195ba9eaf6ec95a33938_1758534034253_89917c5e.webp',
      lessons: 10,
      duration: '40 min'
    },
    {
      title: 'Statistical Literacy',
      description: 'Decode misleading charts and statistics',
      image: 'https://d64gsuwffb70l.cloudfront.net/68d1195ba9eaf6ec95a33938_1758534036034_b85c71df.webp',
      lessons: 15,
      duration: '60 min'
    }
  ];

  return (
    <section className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Education Mode
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Empower yourself with misinformation literacy. Learn to detect fake news, 
            understand manipulation tactics, and become a truth defender.
          </p>
        </div>

        {/* Learning Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {modules.map((module, index) => (
            <div
              key={index}
              onClick={() => setActiveModule(index)}
              className={`cursor-pointer rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 ${
                activeModule === index 
                  ? 'ring-4 ring-green-400 shadow-2xl' 
                  : 'hover:shadow-xl'
              }`}
            >
              <div className="relative">
                <img 
                  src={module.image} 
                  alt={module.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {module.title}
                  </h3>
                  <p className="text-sm text-blue-200 mb-3">
                    {module.description}
                  </p>
                  <div className="flex justify-between text-xs text-green-400">
                    <span>{module.lessons} lessons</span>
                    <span>{module.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Active Module Details */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                {modules[activeModule].title}
              </h3>
              <p className="text-blue-200 text-lg mb-6">
                {modules[activeModule].description}
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-blue-200">
                  <BookOpen className="w-5 h-5 mr-3 text-green-400" />
                  {modules[activeModule].lessons} Interactive Lessons
                </div>
                <div className="flex items-center text-blue-200">
                  <Award className="w-5 h-5 mr-3 text-green-400" />
                  Certification Upon Completion
                </div>
                <div className="flex items-center text-blue-200">
                  <Users className="w-5 h-5 mr-3 text-green-400" />
                  Community Discussion Forums
                </div>
                <div className="flex items-center text-blue-200">
                  <TrendingUp className="w-5 h-5 mr-3 text-green-400" />
                  Track Your Progress
                </div>
              </div>

              <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition-all">
                Start Learning
              </button>
            </div>

            <div className="relative">
              <img 
                src={modules[activeModule].image}
                alt={modules[activeModule].title}
                className="w-full rounded-xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>

        {/* Global Impact Stats */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-8">
            Building Global Truth Literacy
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 rounded-xl p-6">
              <div className="text-3xl font-bold text-green-400 mb-2">2.5M+</div>
              <div className="text-blue-200">Users Educated</div>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <div className="text-3xl font-bold text-green-400 mb-2">150+</div>
              <div className="text-blue-200">Countries Reached</div>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <div className="text-3xl font-bold text-green-400 mb-2">95%</div>
              <div className="text-blue-200">Completion Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;