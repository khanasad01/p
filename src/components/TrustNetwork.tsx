import React from 'react';
import { Network, Shield, Globe, Users, Zap, TrendingUp } from 'lucide-react';

const TrustNetwork: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Trust Graph Network
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Every verification strengthens our global truth infrastructure. 
            Join millions of users building the internet's immune system.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Network Visualization */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="relative w-full h-full">
                {/* Central Node */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Surrounding Nodes */}
                {[
                  { top: '20%', left: '30%', size: 'w-12 h-12' },
                  { top: '25%', right: '25%', size: 'w-10 h-10' },
                  { bottom: '30%', left: '20%', size: 'w-14 h-14' },
                  { bottom: '25%', right: '30%', size: 'w-8 h-8' },
                  { top: '40%', left: '15%', size: 'w-6 h-6' },
                  { top: '60%', right: '15%', size: 'w-10 h-10' }
                ].map((node, index) => (
                  <div
                    key={index}
                    className={`absolute ${node.size} bg-blue-400 rounded-full opacity-70 animate-pulse`}
                    style={{
                      top: node.top,
                      left: node.left,
                      right: node.right,
                      bottom: node.bottom,
                      animationDelay: `${index * 0.5}s`
                    }}
                  ></div>
                ))}

                {/* Connection Lines */}
                <svg className="absolute inset-0 w-full h-full">
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>
                  {/* Lines connecting to center */}
                  <line x1="50%" y1="50%" x2="30%" y2="20%" stroke="url(#lineGradient)" strokeWidth="2" />
                  <line x1="50%" y1="50%" x2="75%" y2="25%" stroke="url(#lineGradient)" strokeWidth="2" />
                  <line x1="50%" y1="50%" x2="20%" y2="70%" stroke="url(#lineGradient)" strokeWidth="2" />
                  <line x1="50%" y1="50%" x2="70%" y2="75%" stroke="url(#lineGradient)" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>

          {/* Network Benefits */}
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <Network className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  Collective Intelligence
                </h3>
                <p className="text-slate-600">
                  Every user verification contributes to our global knowledge base, 
                  making the system smarter and more accurate over time.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  Instant Recognition
                </h3>
                <p className="text-slate-600">
                  Previously verified content is instantly recognized, 
                  providing immediate results for millions of users.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  Trending Misinformation
                </h3>
                <p className="text-slate-600">
                  Real-time detection of viral misinformation patterns 
                  helps prevent widespread distribution before it spreads.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Network Stats */}
        <div className="bg-gradient-to-r from-slate-900 to-blue-900 rounded-3xl p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Global Truth Network Impact
            </h3>
            <p className="text-blue-200 text-lg">
              Real-time statistics from our worldwide verification network
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-green-400 mb-2">12.5M+</div>
              <div className="text-blue-200">Active Verifiers</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-blue-400 mb-2">850M+</div>
              <div className="text-blue-200">Content Verified</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-purple-400 mb-2">195</div>
              <div className="text-blue-200">Countries Protected</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-yellow-400 mb-2">0.3s</div>
              <div className="text-blue-200">Average Response</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustNetwork;